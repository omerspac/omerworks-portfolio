import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
  turnstileToken?: unknown;
}

type RateLimitEntry = {
  count: number;
  resetAt: number;
  lastSubmissionAt: number;
  lastFingerprint: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;
const HEADER_INJECTION_RE = /[\r\n]/;

const DEFAULT_MAX_BODY_BYTES = 16 * 1024;
const DEFAULT_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_RATE_LIMIT_MAX = 5;
const DEFAULT_DUPLICATE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes

const MAX_NAME_LENGTH = 80;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 120;
const MAX_MESSAGE_LENGTH = 5000;
const MIN_MESSAGE_LENGTH = 10;

const rateLimitStore = new Map<string, RateLimitEntry>();

function getEnvInt(name: string, fallback: number, min: number, max: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || !Number.isInteger(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

const MAX_BODY_BYTES = getEnvInt("CONTACT_MAX_BODY_BYTES", DEFAULT_MAX_BODY_BYTES, 1024, 256 * 1024);
const RATE_LIMIT_WINDOW_MS = getEnvInt(
  "CONTACT_RATE_LIMIT_WINDOW_MS",
  DEFAULT_RATE_LIMIT_WINDOW_MS,
  10_000,
  24 * 60 * 60 * 1000,
);
const RATE_LIMIT_MAX = getEnvInt("CONTACT_RATE_LIMIT_MAX", DEFAULT_RATE_LIMIT_MAX, 1, 100);
const DUPLICATE_WINDOW_MS = getEnvInt(
  "CONTACT_DUPLICATE_WINDOW_MS",
  DEFAULT_DUPLICATE_WINDOW_MS,
  10_000,
  24 * 60 * 60 * 1000,
);

function jsonError(message: string, status: number, extraHeaders?: Record<string, string>) {
  return NextResponse.json(
    { ok: false, error: message },
    { status, headers: extraHeaders },
  );
}

function getClientIp(request: Request): string {
  // NOTE: x-forwarded-for is only trustworthy when the app is behind a trusted proxy/CDN
  // that overwrites it (e.g. Cloudflare/Vercel). Without that, it can be spoofed.
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 128);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 128);
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp.slice(0, 128);
  return "unknown";
}

function cleanupRateLimitStore(now: number) {
  if (rateLimitStore.size < 500) return;
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) rateLimitStore.delete(key);
  }
}

function applyRateLimit(ip: string, fingerprint: string, now: number) {
  cleanupRateLimitStore(now);
  const existing = rateLimitStore.get(ip);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
      lastSubmissionAt: now,
      lastFingerprint: fingerprint,
    });
    return { allowed: true as const, remaining: RATE_LIMIT_MAX - 1, resetAt: now + RATE_LIMIT_WINDOW_MS };
  }

  if (existing.lastFingerprint === fingerprint && now - existing.lastSubmissionAt < DUPLICATE_WINDOW_MS) {
    return { allowed: false as const, reason: "duplicate" as const, resetAt: existing.resetAt };
  }

  if (existing.count >= RATE_LIMIT_MAX) {
    return { allowed: false as const, reason: "rate" as const, resetAt: existing.resetAt };
  }

  existing.count += 1;
  existing.lastSubmissionAt = now;
  existing.lastFingerprint = fingerprint;
  rateLimitStore.set(ip, existing);
  return {
    allowed: true as const,
    remaining: Math.max(0, RATE_LIMIT_MAX - existing.count),
    resetAt: existing.resetAt,
  };
}

function normalizeSingleLine(value: string): string {
  return value.replace(CONTROL_CHARS_RE, "").replace(/\s+/g, " ").trim();
}

function normalizeMultiline(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

function hasHeaderInjection(value: string): boolean {
  return HEADER_INJECTION_RE.test(value);
}

function isValidEmail(value: string): boolean {
  if (value.length > MAX_EMAIL_LENGTH) return false;
  if (hasHeaderInjection(value) || /[\s]/.test(value)) return false;
  return EMAIL_RE.test(value);
}

function getStringField(payload: ContactPayload, key: keyof ContactPayload): string | null {
  const value = payload[key];
  if (typeof value === "undefined") return "";
  if (typeof value !== "string") return null;
  return value;
}

async function readJsonBodyWithLimit(request: Request): Promise<{ ok: true; data: unknown } | { ok: false; response: NextResponse }> {
  const contentLength = request.headers.get("content-length");
  if (contentLength) {
    const length = Number(contentLength);
    if (Number.isFinite(length) && length > MAX_BODY_BYTES) {
      return { ok: false, response: jsonError("Request is too large.", 413) };
    }
  }

  const reader = request.body?.getReader();
  if (!reader) {
    return { ok: false, response: jsonError("Invalid request body.", 400) };
  }

  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        return { ok: false, response: jsonError("Request is too large.", 413) };
      }
      chunks.push(value);
    }
  }

  const bodyText = new TextDecoder().decode(Buffer.concat(chunks.map((c) => Buffer.from(c))));
  if (!bodyText) {
    return { ok: false, response: jsonError("Invalid request body.", 400) };
  }

  try {
    return { ok: true, data: JSON.parse(bodyText) as unknown };
  } catch {
    return { ok: false, response: jsonError("Invalid request body.", 400) };
  }
}

function safeLog(event: string, meta: Record<string, string | number | boolean>) {
  // Do not log message content or raw personal data.
  console.warn(`[contact] ${event}`, meta);
}

async function verifyTurnstileToken(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Not configured; honeypot + rate limiting still apply.

  try {
    const body = new URLSearchParams();
    body.set("secret", secret);
    body.set("response", token);
    if (ip && ip !== "unknown") body.set("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });

    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    // Fail closed when Turnstile is configured but verification cannot be completed.
    return false;
  }
}

function getContentType(request: Request): string {
  return (request.headers.get("content-type") || "").toLowerCase();
}

/**
 * Contact API route (server-side).
 *
 * Security measures implemented:
 * - Server-side validation/sanitization and length limits
 * - Per-IP rate limiting and duplicate-submission suppression (best-effort, in-memory)
 * - Honeypot field and optional Cloudflare Turnstile server-side verification
 * - Request size/content-type checks and safe error handling
 * - Email header-injection prevention and server-only recipient/sender config
 *
 * Delivery (Resend):
 * - Set CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, RESEND_API_KEY in server env.
 * - CONTACT_FROM_EMAIL must be a sender on a verified Resend domain
 *   (or onboarding@resend.dev for Resend test mode to your own account email).
 * - Recipient and sender are server-env only; visitor email is used only as Reply-To.
 */
export async function POST(request: Request) {
  const contentType = getContentType(request);
  if (!contentType.includes("application/json")) {
    return jsonError("Unsupported request format.", 415);
  }

  const bodyResult = await readJsonBodyWithLimit(request);
  if (!bodyResult.ok) return bodyResult.response;

  if (!bodyResult.data || typeof bodyResult.data !== "object" || Array.isArray(bodyResult.data)) {
    return jsonError("Invalid request body.", 400);
  }

  const payload = bodyResult.data as ContactPayload;

  // Honeypot: bots often fill hidden fields. Do not reveal the reason.
  const company = getStringField(payload, "company");
  if (company === null) return jsonError("Invalid request.", 400);
  if (company.trim().length > 0) {
    safeLog("honeypot_triggered", { blocked: true });
    return jsonError("Unable to process request.", 400);
  }

  const rawName = getStringField(payload, "name");
  const rawEmail = getStringField(payload, "email");
  const rawSubject = getStringField(payload, "subject");
  const rawMessage = getStringField(payload, "message");
  const rawTurnstileToken = getStringField(payload, "turnstileToken");

  if (rawName === null || rawEmail === null || rawSubject === null || rawMessage === null || rawTurnstileToken === null) {
    return jsonError("Invalid request.", 400);
  }

  const name = normalizeSingleLine(rawName);
  const email = normalizeSingleLine(rawEmail).toLowerCase();
  const subject = normalizeSingleLine(rawSubject);
  const message = normalizeMultiline(rawMessage);

  if (!name || !email || !subject || !message) {
    return jsonError("Please complete all required fields.", 400);
  }

  if (name.length > MAX_NAME_LENGTH || subject.length > MAX_SUBJECT_LENGTH || message.length > MAX_MESSAGE_LENGTH || email.length > MAX_EMAIL_LENGTH) {
    return jsonError("One or more fields exceed the allowed length.", 400);
  }

  if (message.length < MIN_MESSAGE_LENGTH) {
    return jsonError("Message is too short.", 400);
  }

  if (!isValidEmail(email) || hasHeaderInjection(name) || hasHeaderInjection(subject) || hasHeaderInjection(email)) {
    return jsonError("Please provide valid contact details.", 400);
  }

  const ip = getClientIp(request);
  const fingerprint = `${email}|${subject}|${message.slice(0, 200)}`;
  const rate = applyRateLimit(ip, fingerprint, Date.now());
  if (!rate.allowed) {
    const retryAfterSeconds = Math.max(1, Math.ceil((rate.resetAt - Date.now()) / 1000));
    const headers = { "Retry-After": String(retryAfterSeconds) };
    if (rate.reason === "duplicate") {
      return jsonError("This message was already received. Please wait before sending again.", 429, headers);
    }
    safeLog("rate_limited", { retryAfterSeconds });
    return jsonError("Too many requests. Please try again later.", 429, headers);
  }

  // Optional Turnstile verification: only enforced when a token is provided.
  // This keeps the form working when no Turnstile widget is installed, while
  // still verifying tokens when a widget is added later.
  const turnstileSecretConfigured = Boolean(process.env.TURNSTILE_SECRET_KEY);
  const token = rawTurnstileToken.trim();
  if (turnstileSecretConfigured && token) {
    if (token.length > 4096) {
      return jsonError("Unable to verify request.", 400);
    }
    const turnstileOk = await verifyTurnstileToken(token, ip);
    if (!turnstileOk) {
      safeLog("turnstile_failed", { blocked: true });
      return jsonError("Unable to verify request.", 400);
    }
  }

  // Delivery is intentionally not wired up to avoid a fake "working" form.
  // When configuring delivery, ONLY use server-side env vars for recipient/sender.
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const configured = Boolean(toEmail && fromEmail && resendApiKey);

  if (!configured) {
    safeLog("delivery_not_configured", { received: true });
    return jsonError(
      "Contact form delivery is not configured yet. Please use the email link instead.",
      501,
    );
  }

  // IMPORTANT: Never use user input for "to" or "from". Use Reply-To for the visitor.
  const safeSubject = subject.replace(/[\r\n]/g, " ").slice(0, MAX_SUBJECT_LENGTH);
  const safeName = name.replace(/[\r\n]/g, " ").slice(0, MAX_NAME_LENGTH);
  const text = `New portfolio contact form submission\n\nName: ${safeName}\nEmail: ${email}\nSubject: ${safeSubject}\n\nMessage:\n${message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${safeSubject}`,
        text,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      safeLog("provider_error", { status: res.status });
      return jsonError("Unable to send message right now. Please try again later.", 502);
    }

    safeLog("delivery_sent", { accepted: true });
    return NextResponse.json({ ok: true });
  } catch {
    safeLog("provider_exception", { failed: true });
    return jsonError("Unable to send message right now. Please try again later.", 502);
  }
}

export async function GET() {
  return jsonError("Method not allowed.", 405, { Allow: "POST" });
}

export async function PUT() {
  return jsonError("Method not allowed.", 405, { Allow: "POST" });
}

export async function PATCH() {
  return jsonError("Method not allowed.", 405, { Allow: "POST" });
}

export async function DELETE() {
  return jsonError("Method not allowed.", 405, { Allow: "POST" });
}

"use client";

import { useId, useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 80;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 120;
const MAX_MESSAGE_LENGTH = 5000;

function validate(values: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Name is required.";
  else if (name.length > MAX_NAME_LENGTH) errors.name = "Name is too long.";

  if (!email) errors.email = "Email is required.";
  else if (email.length > MAX_EMAIL_LENGTH || !EMAIL_RE.test(email))
    errors.email = "Enter a valid email address.";

  if (!subject) errors.subject = "Subject is required.";
  else if (subject.length > MAX_SUBJECT_LENGTH) errors.subject = "Subject is too long.";

  if (!message) errors.message = "Message is required.";
  else if (message.length < 10) errors.message = "Message should be at least 10 characters.";
  else if (message.length > MAX_MESSAGE_LENGTH) errors.message = "Message is too long.";
  return errors;
}

/**
 * Client Component.
 * Handles form state/validation and submits to the local API route.
 * Actual delivery must be configured on the server (see /api/contact).
 */
export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "", // honeypot (hidden)
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name as keyof FieldErrors]) return prev;
      const next = { ...prev };
      delete next[name as keyof FieldErrors];
      return next;
    });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage("");

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setStatusMessage("Please fix the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          company: values.company,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!res.ok || !data?.ok) {
        setStatus("error");
        setStatusMessage(
          data?.error ||
            "Message could not be sent. The contact form is not configured for delivery yet.",
        );
        return;
      }

      setStatus("success");
      setStatusMessage("Message sent successfully. I'll get back to you soon.");
      setValues({ name: "", email: "", subject: "", message: "", company: "" });
    } catch {
      setStatus("error");
      setStatusMessage(
        "Something went wrong while sending your message. Please try again or use the email link.",
      );
    }
  };

  const fieldClass =
    "mt-2 w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-2/80 transition-colors focus:border-accent focus:outline-none";
  const labelClass = "text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby={`${id}-status`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Name <span className="text-accent">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={MAX_NAME_LENGTH}
            value={values.name}
            onChange={onChange}
            className={fieldClass}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
          />
          {errors.name ? (
            <p id={`${id}-name-error`} className="mt-2 text-xs text-[#d7a0a0]" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email <span className="text-accent">*</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={MAX_EMAIL_LENGTH}
            value={values.email}
            onChange={onChange}
            className={fieldClass}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
          />
          {errors.email ? (
            <p id={`${id}-email-error`} className="mt-2 text-xs text-[#d7a0a0]" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-subject`} className={labelClass}>
          Subject <span className="text-accent">*</span>
        </label>
        <input
          id={`${id}-subject`}
          name="subject"
          type="text"
          required
          maxLength={MAX_SUBJECT_LENGTH}
          value={values.subject}
          onChange={onChange}
          className={fieldClass}
          placeholder="Project inquiry"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? `${id}-subject-error` : undefined}
        />
        {errors.subject ? (
          <p id={`${id}-subject-error`} className="mt-2 text-xs text-[#d7a0a0]" role="alert">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={labelClass}>
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={6}
          maxLength={MAX_MESSAGE_LENGTH}
          value={values.message}
          onChange={onChange}
          className={`${fieldClass} min-h-[160px] resize-y`}
          placeholder="Tell me about your project, timeline, or what you need..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
        />
        {errors.message ? (
          <p id={`${id}-message-error`} className="mt-2 text-xs text-[#d7a0a0]" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot field: hidden from users, present for bots. Do not remove. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input
          id={`${id}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={onChange}
        />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 w-full items-center justify-center bg-foreground px-8 text-[13px] font-medium tracking-[0.08em] text-background transition-colors hover:bg-[#d8d6d1] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>
      </div>

      <div id={`${id}-status`} aria-live="polite" className="min-h-6">
        {statusMessage ? (
          <p
            className={`text-sm leading-6 ${
              status === "success" ? "text-[#b7d3b8]" : "text-[#d7a0a0]"
            }`}
            role={status === "error" ? "alert" : "status"}
          >
            {statusMessage}
          </p>
        ) : null}
      </div>
    </form>
  );
}

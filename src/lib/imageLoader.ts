export default function imageLoader({ src }: { src: string; width?: number; quality?: number }) {
  if (!src) return src;
  if (/^https?:\/\//.test(src) || src.startsWith("data:")) return src;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const normalized = src.startsWith("/") ? src : `/${src}`;
  if (base && normalized.startsWith(`${base}/`)) return normalized;
  return `${base}${normalized}`;
}

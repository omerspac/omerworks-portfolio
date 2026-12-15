import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  /** Optional extra classes for the outer section element. */
  className?: string;
  /** Optional extra classes for the inner container. */
  containerClassName?: string;
  children: ReactNode;
}

/**
 * Server Component.
 * Consistent section wrapper that provides anchor IDs for navigation and
 * a shared max-width container.
 */
export function Section({
  id,
  className = "",
  containerClassName = "",
  children,
}: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`.trim()}>
      <div
        className={`mx-auto w-full max-w-[1400px] px-6 sm:px-8 lg:px-10 ${containerClassName}`.trim()}
      >
        {children}
      </div>
    </section>
  );
}

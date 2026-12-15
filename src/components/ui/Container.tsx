import type { ReactNode } from "react";

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

/** Small utility wrapper for consistent horizontal layout when needed outside Section. */
export function Container({ className = "", children }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[1400px] px-6 sm:px-8 lg:px-10 ${className}`.trim()}>
      {children}
    </div>
  );
}

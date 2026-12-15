"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { PortfolioProject } from "@/src/types/portfolio";
import { assetPath } from "@/src/lib/assetPath";

interface ProjectViewerProps {
  project: PortfolioProject;
  projectIndex: number;
  totalProjects: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  isOpen: boolean;
}

/**
 * Client Component.
 * ArtStation-inspired project detail viewer.
 * - Large images stacked vertically (scrollable)
 * - Dialog semantics + focus management
 * - Escape to close, arrow keys for prev/next project
 * - Background scroll locked while open
 */
export function ProjectViewer({
  project,
  projectIndex,
  totalProjects,
  onClose,
  onPrev,
  onNext,
  isOpen,
}: ProjectViewerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
        return;
      }
      // Basic focus trap within the dialog
      if (event.key === "Tab") {
        const root = panelRef.current;
        if (!root) return;
        const focusable = root.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (event.shiftKey) {
          if (active === first || !root.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (active === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, onPrev, onNext]);

  // When project changes (prev/next), scroll the panel back to top.
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [project.id]);

  const meta = [project.category, project.year ? String(project.year) : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <div
      className="viewer-overlay fixed inset-0 z-[80] bg-black/80"
      data-state={isOpen ? "open" : "closed"}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onMouseDown={(e) => {
        // Close when clicking the backdrop (outside the panel)
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="viewer-panel h-full overflow-y-auto overscroll-contain"
        data-state={isOpen ? "open" : "closed"}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 border-b border-border/80 bg-background/92 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 shrink-0 items-center gap-2 border border-border px-4 text-[12px] font-medium tracking-[0.08em] text-muted transition-all duration-300 hover:border-border-strong hover:text-foreground"
                aria-label="Close project"
                ref={closeButtonRef}
              >
                <span aria-hidden="true" className="text-base leading-none">×</span>
                <span className="hidden sm:inline">Close</span>
              </button>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {project.title}
                </p>
                <p className="text-[11px] tracking-[0.12em] text-muted-2 uppercase">
                  {projectIndex + 1} / {totalProjects}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex h-10 w-10 items-center justify-center border border-border text-muted transition-all duration-300 hover:border-border-strong hover:text-foreground"
                aria-label="Previous project"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15 18 9 12l6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex h-10 w-10 items-center justify-center border border-border text-muted transition-all duration-300 hover:border-border-strong hover:text-foreground"
                aria-label="Next project"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)] lg:gap-12">
            {/* Images column - vertical stack, large */}
            <div className="space-y-6">
              {project.images.map((src, index) => (
                <figure key={src} className="border border-border bg-[#0f0f10]">
                  <Image
                    src={assetPath(src)}
                    alt={`${project.title} - render ${index + 1}`}
                    width={1920}
                    height={1080}
                    sizes="(min-width: 1024px) 68vw, 100vw"
                    className="h-auto w-full"
                    priority={index === 0}
                  />
                </figure>
              ))}
            </div>

            {/* Project info */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <p className="text-[12px] font-medium tracking-[0.24em] text-accent uppercase">
                {meta}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-6 text-base leading-8 text-muted">
                {project.description}
              </p>

              {project.software.length > 0 ? (
                <div className="mt-10 border-t border-border pt-6">
                  <h3 className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
                    Software
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.software.map((tool) => (
                      <li
                        key={tool}
                        className="border border-border bg-background-elevated/50 px-3 py-1.5 text-[12px] text-foreground/90"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-10 border-t border-border pt-6">
                <p className="text-[11px] tracking-[0.16em] text-muted-2 uppercase">
                  {project.images.length} {project.images.length === 1 ? "image" : "images"}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}


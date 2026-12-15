import Image from "next/image";
import type { CSSProperties } from "react";
import type { PortfolioProject } from "@/src/types/portfolio";
import { assetPath } from "@/src/lib/assetPath";

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
  revealDelay?: number;
}

/**
 * Client-rendered child (used by a client parent).
 * Whole card is a button for accessible, keyboard-friendly selection.
 */
export function ProjectCard({ project, onSelect, revealDelay = 0 }: ProjectCardProps) {
  const meta = [project.category, project.year ? String(project.year) : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      className="group"
      data-reveal="fade-up"
      style={{ "--reveal-delay": `${revealDelay}ms` } as CSSProperties}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        aria-label={`Open project: ${project.title}`}
        aria-haspopup="dialog"
      >
        <div className="relative aspect-[4/3] overflow-hidden border border-border bg-background-elevated transition-colors duration-300 group-hover:border-border-strong cursor-pointer">
          <Image
            src={assetPath(project.coverImage)}
            alt={`${project.title} cover render`}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {/* Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-0 flex items-end p-5 sm:p-6">
            <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
              <p className="text-[11px] font-medium tracking-[0.2em] text-white/70 uppercase">
                {project.category}
              </p>
              <p className="mt-2 text-sm text-white/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                View project
                <span aria-hidden="true" className="ml-2 inline-block">
                  →
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
              {meta}
            </p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-white">
              {project.title}
            </h3>
            {project.software.length > 0 ? (
              <p className="mt-2 text-sm leading-6 text-muted">
                {project.software.join(" / ")}
              </p>
            ) : null}
          </div>
          <span
            aria-hidden="true"
            className="mt-1 shrink-0 text-muted-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground"
          >
            ↗
          </span>
        </div>
      </button>
    </article>
  );
}


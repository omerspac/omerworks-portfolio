import { Section } from "@/src/components/layout/Section";
import { SectionHeading } from "@/src/components/layout/SectionHeading";
import { PortfolioGallery } from "@/src/components/portfolio/PortfolioGallery";
import type { CSSProperties } from "react";
import { projects } from "@/src/data/portfolio";

/**
 * Server Component.
 * Renders the portfolio heading and hands static project data to the
 * PortfolioGallery client island (interactive viewer only).
 */
export function PortfolioSection() {
  return (
    <Section id="portfolio" className="border-t border-border">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div data-reveal="fade-up">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected Projects"
            description="A curated selection of 3D modeling and game asset projects"
          />
        </div>
        <p
          data-reveal="fade"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
          className="shrink-0 text-[12px] tracking-[0.16em] text-muted-2 uppercase"
        >
          {projects.length} {projects.length === 1 ? "Project" : "Projects"}
        </p>
      </div>

      <div className="mt-12">
        <PortfolioGallery projects={projects} />
      </div>
    </Section>
  );
}


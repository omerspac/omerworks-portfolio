"use client";

import { useCallback, useEffect, useState } from "react";
import type { PortfolioProject } from "@/src/types/portfolio";
import { ProjectCard } from "@/src/components/portfolio/ProjectCard";
import { ProjectViewer } from "@/src/components/portfolio/ProjectViewer";

interface PortfolioGalleryProps {
  projects: PortfolioProject[];
}

/**
 * Client Component.
 * Manages selection state for the project viewer (small interactive island).
 * Project data is passed in from the server-rendered Portfolio section.
 */
export function PortfolioGallery({ projects }: PortfolioGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [viewerVisible, setViewerVisible] = useState(false);

  const handleSelect = useCallback((project: PortfolioProject) => {
    const index = projects.findIndex((p) => p.id === project.id);
    setSelectedIndex(index >= 0 ? index : 0);
  }, [projects]);

  const handleClose = useCallback(() => {
    // Play exit transition, then unmount.
    setViewerVisible(false);
    window.setTimeout(() => {
      setSelectedIndex(null);
    }, 420);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return current;
      return (current - 1 + projects.length) % projects.length;
    });
  }, [projects.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return current;
      return (current + 1) % projects.length;
    });
  }, [projects.length]);

  // Trigger entrance transition on open.
  useEffect(() => {
    if (selectedIndex === null) return;
    const frame = requestAnimationFrame(() => setViewerVisible(true));
    return () => cancelAnimationFrame(frame);
  }, [selectedIndex]);

  // Prefetch adjacent project images for smoother next/prev navigation.
  useEffect(() => {
    if (selectedIndex === null || projects.length < 2) return;
    const next = projects[(selectedIndex + 1) % projects.length];
    const prev = projects[(selectedIndex - 1 + projects.length) % projects.length];
    const urls = [next.coverImage, prev.coverImage];
    urls.forEach((url) => {
      const img = new window.Image();
      img.src = url;
    });
  }, [selectedIndex, projects]);

  if (projects.length === 0) {
    return (
      <div className="border border-dashed border-border px-6 py-14 text-center">
        <p className="text-sm text-muted">No projects to display yet.</p>
        <p className="mt-2 text-sm text-muted-2">
          Add entries to <code className="font-mono text-foreground/80">src/data/portfolio.ts</code>{" "}
          and place images in{" "}
          <code className="font-mono text-foreground/80">public/images/portfolio/</code>.
        </p>
      </div>
    );
  }

  const selectedProject = selectedIndex !== null ? projects[selectedIndex] : null;

  return (
    <>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={handleSelect}
            revealDelay={index * 90}
          />
        ))}
      </div>

      {selectedProject && selectedIndex !== null ? (
        <ProjectViewer
          project={selectedProject}
          projectIndex={selectedIndex}
          totalProjects={projects.length}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
          isOpen={viewerVisible}
        />
      ) : null}
    </>
  );
}

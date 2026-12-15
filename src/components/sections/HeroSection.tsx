import Image from "next/image";
import type { CSSProperties } from "react";
import { Section } from "@/src/components/layout/Section";
import { siteConfig } from "@/src/data/site";
import { assetPath } from "@/src/lib/assetPath";

/**
 * Server Component.
 * Home/Hero: cinematic introduction for the 3D artist portfolio.
 * Featured artwork path is configurable via `siteConfig.heroImage`.
 */
export function HeroSection() {
  const hasHeroImage = Boolean(siteConfig.heroImage.src);

  return (
    <Section
      id="home"
      className="relative overflow-hidden pt-16 sm:pt-24 lg:pt-28"
    >
      {/* Subtle cinematic backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_70%_45%,rgba(200,164,106,0.10)_0%,rgba(255,255,255,0.02)_35%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent"
      />

      <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-8">
        <div className="max-w-2xl pb-6 lg:pb-20">
          <p
            data-reveal="fade-up"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
            className="flex items-center gap-4 text-[12px] font-medium tracking-[0.26em] text-muted uppercase"
          >
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            <span>{siteConfig.title}</span>
          </p>

          <h1
            data-reveal="fade-up"
            style={{ "--reveal-delay": "90ms" } as CSSProperties}
            className="mt-7 text-5xl font-semibold leading-[0.92] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
          >
            <span className="block">Designing</span>
            <span className="block text-muted">Game-Ready</span>
            <span className="block">3D Models</span>
          </h1>

          <p
            data-reveal="fade-up"
            style={{ "--reveal-delay": "180ms" } as CSSProperties}
            className="mt-8 max-w-xl text-base leading-8 text-muted sm:text-lg"
          >
            {siteConfig.tagline}
          </p>

          <div
            data-reveal="fade-up"
            style={{ "--reveal-delay": "270ms" } as CSSProperties}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#portfolio"
              className="inline-flex h-12 items-center justify-center bg-foreground px-8 text-[13px] font-medium tracking-[0.08em] text-background transition-all duration-300 hover:bg-[#d8d6d1]"
            >
              Explore My Work
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center border border-border-strong px-8 text-[13px] font-medium tracking-[0.08em] text-foreground transition-all duration-300 hover:border-muted hover:bg-white/[0.03]"
            >
              Contact Me
            </a>
          </div>

          <div
            data-reveal="fade-up"
            style={{ "--reveal-delay": "360ms" } as CSSProperties}
            className="mt-14 flex items-center gap-8 border-t border-border pt-6"
          >
            <div>
              <p className="text-[11px] tracking-[0.18em] text-muted-2 uppercase">Focus</p>
              <p className="mt-2 text-sm text-foreground">Game Assets &amp; Props</p>
            </div>
            <div className="h-8 w-px bg-border" aria-hidden="true" />
            <div>
              <p className="text-[11px] tracking-[0.18em] text-muted-2 uppercase">Craft</p>
              <p className="mt-2 text-sm text-foreground">Modeling &amp; Texturing</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-4xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-px top-[10%] hidden h-[65%] w-px bg-gradient-to-b from-transparent via-border-strong to-transparent lg:block"
          />

          {hasHeroImage ? (
            <figure
              data-reveal="fade-scale"
              style={{ "--reveal-delay": "180ms" } as CSSProperties}
              className="relative"
            >
              <Image
                src={assetPath(siteConfig.heroImage.src)}
                alt={siteConfig.heroImage.alt}
                width={siteConfig.heroImage.width}
                height={siteConfig.heroImage.height}
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="mt-4 flex items-center justify-between gap-4 text-[11px] tracking-[0.16em] text-muted-2 uppercase">
                <span>Featured Artwork</span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
                <span>{siteConfig.name}</span>
              </figcaption>
            </figure>
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center border border-border bg-background-elevated/40">
              <div className="px-6 text-center">
                <p className="text-[11px] tracking-[0.24em] text-muted-2 uppercase">
                  Featured Artwork
                </p>
                <p className="mt-3 text-sm text-muted">
                  Add a local image path in{" "}
                  <code className="font-mono text-[12px] text-foreground/80">
                    src/data/site.ts
                  </code>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}



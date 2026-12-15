import Image from "next/image";
import type { CSSProperties } from "react";
import { Section } from "@/src/components/layout/Section";
import { SectionHeading } from "@/src/components/layout/SectionHeading";
import { siteConfig } from "@/src/data/site";
import { assetPath } from "@/src/lib/assetPath";

const workflowSteps = [
  {
    number: "01",
    title: "Concept & Reference",
    description: "Gather references, define the asset's purpose, and set visual direction.",
  },
  {
    number: "02",
    title: "Blockout & Modeling",
    description: "Build the primary forms and proportions to establish a solid foundation.",
  },
  {
    number: "03",
    title: "High-Poly / Low-Poly",
    description: "Add details where needed and design a clean, game-ready high/low-poly mesh.",
  },
  {
    number: "04",
    title: "UV Mapping",
    description: "Create efficient UVs for clean texturing and consistent texel density.",
  },
  {
    number: "05",
    title: "Texturing & Materials",
    description: "Author PBR materials that bring surface detail, wear, and realism to life.",
  },
  {
    number: "06",
    title: "Final Presentation",
    description: "Light and render the asset to showcase it clearly and professionally.",
  },
] as const;

/** Server Component. */
export function AboutSection() {
  const hasAboutImage = Boolean(siteConfig.aboutImage.src);

  return (
    <Section id="about" className="border-t border-border">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <div data-reveal="fade-up">
            <SectionHeading
              eyebrow="About"
              title="Built with detail. Made for real-time."
              description="Hi, I'm Omer,"
            />
          </div>

          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            <p data-reveal="fade-up" style={{ "--reveal-delay": "80ms" } as CSSProperties}>
              With 4 years experience, I specialize in creating custom 3D models for Roblox and other game projects. Whether you need weapons, tools, furniture, environment props, vehicles, or stylized game assets, I can bring your ideas to life with clean, optimized models ready for game development.
            </p>
            <p data-reveal="fade-up" style={{ "--reveal-delay": "160ms" } as CSSProperties}>
              I enjoy the full process of 3D creation, from gathering references and
              blocking out forms to the final textured render. Whether it&apos;s a
              game-ready prop, a vehicle, or a hard-surface asset, I care about the
              details that make a piece convincing.
            </p>
          </div>

          <div
            data-reveal="fade-up"
            style={{ "--reveal-delay": "300ms" } as CSSProperties}
            className="mt-10 border-t border-border pt-8"
          >
            <p className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
              Highlights
            </p>
            <div className="mt-5 flex items-end gap-4">
              <p className="font-display text-4xl font-semibold leading-none tracking-tight text-foreground sm:text-5xl">
                50<span className="text-accent">+</span>
              </p>
              <div className="pb-1">
                <p className="text-[13px] font-medium tracking-[0.04em] text-foreground">
                  Orders Completed
                </p>
                <p className="mt-1 text-[12px] leading-5 text-muted">
                  Delivered for clients as a freelance 3D artist
                </p>
              </div>
            </div>
          </div>

          <dl
            data-reveal="fade-up"
            style={{ "--reveal-delay": "360ms" } as CSSProperties}
            className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 sm:max-w-md"
          >
            <div>
              <dt className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
                Specialization
              </dt>
              <dd className="mt-2 text-sm leading-6 text-foreground">
                Game-ready assets &amp; props
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
                Location
              </dt>
              <dd className="mt-2 text-sm leading-6 text-foreground">
                {siteConfig.location}
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          {hasAboutImage ? (
            <figure data-reveal="fade-right" className="relative">
              <div className="relative overflow-hidden border border-border bg-background-elevated">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:32px_32px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_35%,rgba(200,164,106,0.12),transparent_70%)]"
                />
                <div className="relative mx-auto flex aspect-[4/5] w-full max-w-[560px] items-center justify-center p-10 sm:p-14">
                  <div className="relative w-full">
                    <div className="relative mx-auto aspect-[2092/2326] w-full max-w-[340px]">
                      <Image
                        src={assetPath(siteConfig.aboutImage.src)}
                        alt={siteConfig.aboutImage.alt}
                        fill
                        sizes="(min-width: 1024px) 28vw, 70vw"
                        className="object-contain drop-shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                    <div className="mt-10 border-t border-border/80 pt-6 text-center">
                      <p className="font-display text-lg font-semibold tracking-[0.18em] text-foreground uppercase">
                        {siteConfig.name}
                      </p>
                      <p className="mt-2 text-[11px] tracking-[0.22em] text-muted-2 uppercase">
                        {siteConfig.title}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l border-t border-accent/50"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b border-r border-accent/50"
                />
              </div>
              <figcaption className="mt-4 flex items-center gap-4 text-[11px] tracking-[0.16em] text-muted-2 uppercase">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                <span>OmerWorks© 2026</span>
              </figcaption>
            </figure>
          ) : (
            <div className="flex aspect-[4/5] w-full items-center justify-center border border-border bg-background-elevated/40">
              <p className="px-6 text-center text-sm text-muted">
                Add an about image in{" "}
                <code className="font-mono text-[12px] text-foreground/80">
                  src/data/site.ts
                </code>
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-20 border-t border-border pt-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div data-reveal="fade-up">
            <p className="text-[12px] font-medium tracking-[0.24em] text-accent uppercase">
              Workflow
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              From reference to final render.
            </h3>
          </div>
          <p data-reveal="fade-up" style={{ "--reveal-delay": "100ms" } as CSSProperties} className="max-w-md text-sm leading-7 text-muted">
            A structured, production-minded process that keeps assets consistent, optimized,
            and presentation-ready.
          </p>
        </div>

        <ol className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {workflowSteps.map((step, index) => (
            <li
              key={step.number}
              data-reveal="fade-up"
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              className="bg-background p-6 sm:p-7"
            >
              <p className="font-mono text-[12px] tracking-[0.12em] text-accent">
                {step.number}
              </p>
              <h4 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                {step.title}
              </h4>
              <p className="mt-3 text-sm leading-7 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}


import Image from "next/image";
import type { CSSProperties } from "react";
import { Section } from "@/src/components/layout/Section";
import { SectionHeading } from "@/src/components/layout/SectionHeading";
import { skillGroups } from "@/src/data/portfolio";
import { assetPath } from "@/src/lib/assetPath";

const softwareLogos: Record<string, string> = {
  "Autodesk 3ds Max": "/images/softwares/3ds-max-logo.png",
  "Autodesk Maya": "/images/softwares/maya-logo.png",
  "Blender": "/images/softwares/blender-logo.png",
  "Adobe Photoshop": "/images/softwares/photoshop-logo.png",
  "Adobe Illustrator": "/images/softwares/illustrator-logo.png",
};

function SoftwareCard({ name, span = false, index = 0 }: { name: string; span?: boolean; index?: number }) {
  const logo = softwareLogos[name];

  return (
    <li
      data-reveal="fade-up"
      style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
      className={[
        "group flex items-center gap-4 border border-border bg-background-elevated/30 px-5 py-5 transition-colors duration-300 hover:border-border-strong hover:bg-background-elevated/60",
        span ? "sm:col-span-2" : "",
      ].join(" ")}
    >
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center border border-border bg-background/80 p-2 transition-colors duration-300 group-hover:border-border-strong">
        {logo ? (
          <Image
            src={assetPath(logo)}
            alt={`${name} logo`}
            width={48}
            height={48}
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="text-[11px] font-semibold tracking-[0.08em] text-foreground uppercase">
            {name.slice(0, 2)}
          </span>
        )}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{name}</p>
        <p className="mt-1 text-[11px] tracking-[0.14em] text-muted-2 uppercase">Software</p>
      </div>
    </li>
  );
}

function SkillPill({ name, span = false, index = 0 }: { name: string; span?: boolean; index?: number }) {
  return (
    <li
      data-reveal="fade-up"
      style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
      className={[
        "flex min-h-[90px] items-center gap-3 border border-border bg-background-elevated/20 px-5 py-4 transition-colors duration-300 hover:border-border-strong hover:bg-background-elevated/40",
        span ? "sm:col-span-2" : "",
      ].join(" ")}
    >
      <span aria-hidden="true" className="h-px w-4 shrink-0 bg-accent/70" />
      <span className="text-sm text-foreground/90">{name}</span>
    </li>
  );
}

/** Server Component. */
export function SkillsSection() {
  const softwareGroup = skillGroups.find((g) => g.title === "Softwares");
  const technicalGroup = skillGroups.find((g) => g.title === "Technical Skills");

  const softwares = softwareGroup?.items ?? [];
  const technicalSkills = technicalGroup?.items ?? [];

  return (
    <Section id="skills" className="border-t border-border">
      <div className="max-w-3xl" data-reveal="fade-up">
        <SectionHeading
          eyebrow="Skills"
          title="Skills & Expertise"
          description="The tools and technical disciplines I use to build detailed, game-ready 3D assets from concept to final presentation."
        />
      </div>

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-2 lg:gap-10">
        <div className="flex h-full flex-col">
          <div className="flex min-h-[28px] items-center gap-4" data-reveal="fade-up">
            <span
              aria-hidden="true"
              className="font-mono text-[12px] tracking-[0.12em] text-accent"
            >
              01
            </span>
            <h3 className="text-sm font-semibold tracking-[0.14em] text-foreground uppercase">
              Softwares
            </h3>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {softwares.map((name, index) => {
              const isLastOdd = softwares.length % 2 === 1 && index === softwares.length - 1;
              return <SoftwareCard key={name} name={name} span={isLastOdd} index={index} />;
            })}
          </ul>
        </div>

        <div className="flex h-full flex-col">
          <div className="flex min-h-[28px] items-center gap-4" data-reveal="fade-up" style={{ "--reveal-delay": "60ms" } as CSSProperties}>
            <span
              aria-hidden="true"
              className="font-mono text-[12px] tracking-[0.12em] text-accent"
            >
              02
            </span>
            <h3 className="text-sm font-semibold tracking-[0.14em] text-foreground uppercase">
              Technical Skills
            </h3>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {technicalSkills.map((name, index) => (
              <SkillPill
                key={name}
                name={name}
                span={name === "Game Asset Optimization"}
                index={index}
              />
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}


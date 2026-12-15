import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/src/data/site";
import { assetPath } from "@/src/lib/assetPath";
import { SiteNav } from "./SiteNav";

/**
 * Server Component (shell).
 * Renders the sticky header and brand. Interactive behavior (mobile toggle,
 * active section highlight) is isolated in the SiteNav client island.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/88 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-[1400px] items-center justify-between px-6 sm:px-8 lg:px-10">
        <Link
          href="#home"
          className="group inline-flex items-center gap-3 text-foreground"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="relative block h-10 w-10 shrink-0 overflow-hidden border border-border bg-background-elevated/60">
            <Image
              src={assetPath(siteConfig.logo.src)}
              alt={siteConfig.logo.alt}
              fill
              sizes="40px"
              className="object-contain p-1.5"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[16px] font-semibold tracking-[0.08em] text-foreground uppercase">
              {siteConfig.name}
            </span>
            <span className="mt-1 text-[10px] tracking-[0.2em] text-muted-2 uppercase">
              3D Artist
            </span>
          </span>
        </Link>

        <SiteNav />
      </div>
    </header>
  );
}


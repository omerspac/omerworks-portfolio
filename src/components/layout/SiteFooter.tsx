import Image from "next/image";
import { navItems } from "@/src/data/navigation";
import { siteConfig, socialLinks } from "@/src/data/site";
import { assetPath } from "@/src/lib/assetPath";

const copyrightYear = 2026;

/** Server Component. */
export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-12 border-b border-border pb-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.6fr)_minmax(0,0.6fr)] md:gap-8">
          <div className="max-w-md">
            <div className="flex items-center gap-4">
              <span className="relative block h-12 w-12 shrink-0 overflow-hidden border border-border bg-background-elevated/60">
                <Image
                  src={assetPath(siteConfig.logo.src)}
                  alt={siteConfig.logo.alt}
                  fill
                  sizes="48px"
                  className="object-contain p-1.5"
                />
              </span>
              <div>
                <p className="font-display text-[16px] font-semibold tracking-[0.08em] text-foreground uppercase">
                  {siteConfig.name}
                </p>
                <p className="mt-1 text-[10px] tracking-[0.2em] text-muted-2 uppercase">
                  3D Artist / Game Asset Artist
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-muted">
              Crafting game-ready assets with a focus on form, detail, and storytelling.
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-block text-sm text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`${siteConfig.contact.fiverrUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {siteConfig.contact.fiverrUrl}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-muted-2 uppercase">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-muted-2 uppercase">
              Connect
            </p>
            <ul className="mt-5 space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true" className="text-muted-2">
                      â†—
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[12px] tracking-[0.04em] text-muted-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Â© {copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-muted-2/80">Portfolio</p>
        </div>
      </div>
    </footer>
  );
}


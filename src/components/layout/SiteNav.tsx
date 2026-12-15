"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/src/data/site";
import { assetPath } from "@/src/lib/assetPath";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * Client Component.
 * Keeps interactivity (mobile menu toggle) isolated so the rest of the layout
 * can remain a Server Component.
 */
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("#home");

  useEffect(() => {
    const ids = navItems.map((item) => item.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveHash(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));

    const syncHash = () => {
      const hash = window.location.hash;
      if (hash && ids.some((id) => `#${id}` === hash)) setActiveHash(hash);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/88 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-6 py-4 sm:px-8 lg:px-10">
        <Link
          href="#home"
          className="group inline-flex items-center gap-3 text-foreground transition-opacity duration-300 hover:opacity-90"
          aria-label={`${siteConfig.name} home`}
          onClick={() => {
            setOpen(false);
            setActiveHash("#home");
          }}
        >
          <span className="relative block h-10 w-10 overflow-hidden">
            <Image
              src={assetPath(siteConfig.logo.src)}
              alt={siteConfig.logo.alt}
              fill
              sizes="40px"
              className="object-contain"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-[0.12em] uppercase">
              {siteConfig.name}
            </span>
            <span className="mt-1 text-[10px] tracking-[0.2em] text-muted-2 uppercase">
              {siteConfig.title}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={[
                  "relative text-[13px] tracking-[0.04em] transition-colors duration-300 hover:text-foreground",
                  isActive ? "text-foreground" : "text-muted",
                ].join(" ")}
                onClick={() => setActiveHash(item.href)}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={[
                    "absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300",
                    isActive ? "w-full opacity-100" : "w-0 opacity-0",
                  ].join(" ")}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center border border-border-strong px-4 py-2 text-[12px] font-medium tracking-[0.08em] text-foreground transition-all duration-300 hover:border-muted hover:bg-white/[0.03]"
            onClick={() => setActiveHash("#contact")}
          >
            Let&apos;s work
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors duration-300 hover:border-border-strong md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-4" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 block h-px w-4 bg-current transition-transform ${
                open ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[5px] block h-px w-4 bg-current transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[10px] block h-px w-4 bg-current transition-transform ${
                open ? "translate-y-[-5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-background/96 px-6 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={[
                      "block py-1 text-[14px] tracking-[0.04em] transition-colors duration-300 hover:text-foreground",
                      isActive ? "text-foreground" : "text-muted",
                    ].join(" ")}
                    onClick={() => {
                      setOpen(false);
                      setActiveHash(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center border border-border-strong px-4 py-2 text-[12px] font-medium tracking-[0.08em] text-foreground transition-all duration-300 hover:border-muted hover:bg-white/[0.03]"
                onClick={() => {
                  setOpen(false);
                  setActiveHash("#contact");
                }}
              >
                Let&apos;s work
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}


"use client";

import { useEffect } from "react";

/**
 * Tiny client island that enables scroll-triggered reveal animations.
 * - Elements opt in via `data-reveal` (and optional `data-reveal-delay`).
 * - Default state is visible (no-JS / pre-hydration safe).
 * - Uses Web Animations API only (no DOM attribute/class mutations on React elements)
 *   to avoid hydration mismatches.
 * - Animates once per element.
 */
export function ScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (elements.length === 0) return;

    const vh = window.innerHeight || document.documentElement.clientHeight;
    const seen = new WeakSet<HTMLElement>();

    const getInitialTransform = (el: HTMLElement) => {
      const type = el.dataset.reveal;
      switch (type) {
        case "fade":
          return "translate3d(0, 0px, 0) scale(1)";
        case "fade-scale":
          return "translate3d(0, 14px, 0) scale(0.985)";
        case "fade-left":
          return "translate3d(-18px, 0, 0) scale(1)";
        case "fade-right":
          return "translate3d(18px, 0, 0) scale(1)";
        case "fade-up":
        default:
          return "translate3d(0, 22px, 0) scale(1)";
      }
    };

    const animateIn = (el: HTMLElement, fade: boolean) => {
      if (seen.has(el)) return;
      seen.add(el);
      const delay = Number.parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
      const from = {
        opacity: fade ? 0 : 1,
        transform: getInitialTransform(el),
      };
      const to = { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" };
      el.animate([from, to], {
        duration: 700,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      });
    };

    const primeHidden = (el: HTMLElement) => {
      el.animate(
        [
          { opacity: 0, transform: getInitialTransform(el) },
          { opacity: 0, transform: getInitialTransform(el) },
        ],
        { duration: 1, fill: "both" },
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          animateIn(el, true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      const inView = rect.top < vh * 0.95 && rect.bottom > 0;
      if (inView) {
        // Above-the-fold: subtle motion without opacity flash.
        animateIn(el, false);
      } else {
        primeHidden(el);
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, []);

  return null;
}

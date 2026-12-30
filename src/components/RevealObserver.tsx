"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Shows each [data-reveal] element once it nears the screen (or is already above it).
 * Checks live on scroll, at most once per frame, so nodes React re-renders are never missed.
 */
export default function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const pending = () => document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const all = () => pending().forEach((el) => el.setAttribute("data-in", ""));
      all();
      const t = window.setTimeout(all, 500);
      return () => window.clearTimeout(t);
    }
    let raf = 0;
    const sweep = () => {
      raf = 0;
      const limit = window.innerHeight * 0.92;
      pending().forEach((el) => { if (el.getBoundingClientRect().top < limit) el.setAttribute("data-in", ""); });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(sweep); };
    queue();
    const t = window.setTimeout(queue, 400); // after hydration settles
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); cancelAnimationFrame(raf); window.clearTimeout(t); };
  }, [pathname]);
  return null;
}

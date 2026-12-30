"use client";
import { useEffect, useState } from "react";

/**
 * Phones only: a "Request quotes" bar that appears after the hero and hides
 * while the form or the footer is on screen, so it never sits over them.
 */
export default function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero-title")?.closest("section");
    const blockers = [document.getElementById("request"), document.querySelector("footer")].filter(Boolean) as Element[];
    let pastHero = false;
    const seen = new Set<Element>();
    const sync = () => setShow(pastHero && seen.size === 0);
    const heroIO = new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); });
    const blockIO = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); sync(); });
    if (hero) heroIO.observe(hero);
    blockers.forEach((b) => blockIO.observe(b));
    return () => { heroIO.disconnect(); blockIO.disconnect(); };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-[var(--dur-fast)] lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
      inert={!show}
    >
      <a href="#request" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent font-semibold text-white">
        Request quotes
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
      </a>
    </div>
  );
}

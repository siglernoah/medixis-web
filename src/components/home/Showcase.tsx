"use client";
import { categories } from "@/lib/site";

/** Tell the quote form which category was picked, then bring the form into view. */
export function pickCategory(title: string) {
  window.dispatchEvent(new CustomEvent("mx:category", { detail: title }));
  const el = document.getElementById("request");
  el?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  window.setTimeout(() => document.getElementById("q-details")?.focus({ preventScroll: true }), 600);
}

/**
 * Equipment showcase (dark moment 1). Each panel has a clearly marked photo slot:
 * add `image: { src, alt }` to a category in src/lib/site.ts to replace the placeholder.
 */
export default function Showcase() {
  return (
    <section id="equipment" aria-labelledby="equipment-title" className="navy on-dark scroll-mt-16 overflow-hidden py-[clamp(4.5rem,10vw,8rem)]">
      <div className="container-content flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 id="equipment-title" className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-white">What we source.</h2>
        <p className="max-w-sm text-on-dark-muted">From a single device to the supplies you reorder. Pick a category to start a request.</p>
      </div>

      <ul className="snap-row container-content mt-10 flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible">
        {categories.map((c, i) => {
          const big = i < 2, last = i >= 5;
          const img = (c as { image?: { src: string; alt: string } }).image;
          return (
            <li key={c.slug} className={`w-[78vw] max-w-[22rem] shrink-0 sm:w-[46vw] lg:w-auto lg:max-w-none ${big || last ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <a
                href={`?category=${c.slug}#request`}
                onClick={(e) => { e.preventDefault(); history.replaceState(null, "", `?category=${c.slug}#request`); pickCategory(c.title); }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] border border-white/10 bg-ink-raised transition-colors duration-[var(--dur-fast)] hover:border-turquoise/60 focus-visible:border-turquoise"
              >
                <div className={`relative ${big ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3]"} overflow-hidden`}>
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[var(--dur-slow)] group-hover:scale-[1.03]" />
                  ) : (
                    <div className="ph-slot flex h-full w-full items-end p-4" data-placeholder={c.slug}>
                      <span className="rounded-full border border-white/20 bg-ink/60 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-on-dark-muted">
                        Photo to come · 1600 × 1200
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className={`font-serif font-normal leading-tight text-white ${big ? "text-[1.75rem] md:text-[2rem]" : "text-[1.5rem]"}`}>{c.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-on-dark-muted">{c.body}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.9375rem] font-semibold text-turquoise">
                    Request quotes<span className="sr-only"> for {c.title}</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-[var(--dur-fast)] group-hover:translate-x-1"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="container-content mt-6 text-small text-on-dark-muted lg:hidden" aria-hidden="true">Swipe to see all categories →</p>
    </section>
  );
}

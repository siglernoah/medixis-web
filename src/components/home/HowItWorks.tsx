"use client";
import { useEffect, useRef } from "react";
import { steps } from "@/lib/site";

// The Medixis heartbeat: a flat line with three ECG beats, one above each step.
const HB_W = 1000, HB_H = 60;
const PEAKS = [1 / 6, 3 / 6, 5 / 6];
const beat = (x: number) => `H${x} l14 -5 l12 5 h14 l7 9 l13 -46 l13 52 l8 -15 h16 l18 -7 l16 7`;
const HEARTBEAT = `M0 30 ${PEAKS.map((p) => beat(p * HB_W - 60)).join(" ")} H${HB_W}`;

export default function HowItWorks() {
  const section = useRef<HTMLElement>(null);
  const pulse = useRef<SVGPathElement>(null);
  const dot = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const line = pulse.current!, sec = section.current!;
    const len = line.getTotalLength();
    const draw = (p: number) => {
      line.style.strokeDashoffset = String(1 - p);
      const pt = line.getPointAtLength(len * p);
      const box = line.ownerSVGElement!.getBoundingClientRect();
      if (dot.current) {
        dot.current.style.transform = `translate(${(pt.x / HB_W) * box.width}px, ${(pt.y / HB_H) * box.height}px)`;
        dot.current.style.opacity = p > 0.01 && p < 0.99 ? "1" : "0";
      }
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(1); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect(), vh = window.innerHeight;
      // 0 when the section top reaches 80% of the viewport, 1 when its middle passes 35%
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height * 0.5 + vh * 0.45)));
      draw(p);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={section} id="how-it-works" aria-labelledby="how-title" className="scroll-mt-16 py-[clamp(4.5rem,10vw,8rem)]">
      <div className="container-content">
        <h2 id="how-title" className="max-w-[14ch] text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">How it works.</h2>

        <div className="relative mt-10 h-12 w-full md:mt-14 md:h-14" aria-hidden="true">
          <svg viewBox={`0 0 ${HB_W} ${HB_H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <path d={HEARTBEAT} fill="none" stroke="var(--color-line)" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <path ref={pulse} d={HEARTBEAT} pathLength={1} fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
          </svg>
          <span ref={dot} className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 rounded-full bg-accent opacity-0 shadow-[0_0_0_6px_rgb(0_114_133/0.15)]" />
        </div>

        <ol className="mt-8 grid gap-10 md:mt-10 md:grid-cols-3 md:gap-8">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-ink pt-6">
              <span className="font-serif text-[3.5rem] leading-none text-accent" aria-hidden="true">{s.n}</span>
              <h3 className="mt-5 text-[1.5rem] leading-tight">
                <span className="sr-only">Step {s.n}: </span>{s.title}
              </h3>
              <p className="mt-3 max-w-[22rem] text-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

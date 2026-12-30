"use client";
import { useEffect, useRef } from "react";
import { ACCENT, WORD } from "@/components/Logo";

/**
 * Two simple diagrams, drawn left to right when scrolled into view:
 *  1. Without an intermediary: the clinic deals with every party itself.
 *  2. With Medixis: the clinic has one point of contact.
 * Black outlines, Arial. Horizontal on wide screens, top-to-bottom on phones.
 */
const PARTIES = ["Manufacturer", "Supplier", "Distributor", "Financing partners", "Installation", "Logistics*", "Maintenance*"];
const NAVY = "#060D17";
const FONT = 'Arial, Helvetica, sans-serif';

type Box = { x: number; y: number; w: number; h: number; label: string; strong?: boolean };

function curve(x1: number, y1: number, x2: number, y2: number, vertical: boolean) {
  if (vertical) { const m = (y2 - y1) / 2; return `M${x1} ${y1} C${x1} ${y1 + m}, ${x2} ${y2 - m}, ${x2} ${y2}`; }
  const m = (x2 - x1) / 2; return `M${x1} ${y1} C${x1 + m} ${y1}, ${x2 - m} ${y2}, ${x2} ${y2}`;
}

function layout(withUs: boolean, vertical: boolean) {
  const boxes: Box[] = [];
  const lines: { d: string; delay: number }[] = [];
  const nodeDelay: number[] = [];
  if (!vertical) {
    // 760 x 274; seven parties stacked on the right, centre line at y = 135
    const clinic: Box = { x: 10, y: 115, w: 140, h: 40, label: "Your clinic" };
    const parties = PARTIES.map((label, i): Box => ({ x: 590, y: 6 + i * 38, w: 160, h: 30, label }));
    boxes.push(clinic); nodeDelay.push(0);
    if (withUs) {
      const mx: Box = { x: 310, y: 112, w: 160, h: 46, label: "Medixis", strong: true };
      lines.push({ d: curve(clinic.x + clinic.w, 135, mx.x, 135, false), delay: 0.3 });
      boxes.push(mx); nodeDelay.push(0.75);
      parties.forEach((p, i) => { lines.push({ d: curve(mx.x + mx.w, 135, p.x, p.y + p.h / 2, false), delay: 1.05 + i * 0.07 }); boxes.push(p); nodeDelay.push(1.5 + i * 0.07); });
    } else {
      parties.forEach((p, i) => { lines.push({ d: curve(clinic.x + clinic.w, 135, p.x, p.y + p.h / 2, false), delay: 0.3 + i * 0.12 }); boxes.push(p); nodeDelay.push(0.9 + i * 0.12); });
    }
    return { vb: "0 0 760 274", boxes, lines, nodeDelay };
  }
  // 340 wide, top to bottom. Parties sit in two columns either side of a central spine,
  // with a branch to each box, so no line passes behind another box.
  const bottom = withUs ? 228 : 104;
  const clinic: Box = { x: 110, y: 6, w: 120, h: 40, label: "Your clinic" };
  const parties = PARTIES.map((label, i): Box => ({ x: i % 2 ? 188 : 2, y: bottom + Math.floor(i / 2) * 44, w: 150, h: 34, label }));
  const branch = (fromY: number, p: Box, i: number) => {
    const cy = p.y + p.h / 2, edge = i % 2 ? p.x : p.x + p.w;
    return `M170 ${fromY} V${cy} H${edge}`;
  };
  boxes.push(clinic); nodeDelay.push(0);
  if (withUs) {
    const mx: Box = { x: 95, y: 136, w: 150, h: 46, label: "Medixis", strong: true };
    lines.push({ d: curve(170, 46, 170, mx.y, true), delay: 0.3 }); boxes.push(mx); nodeDelay.push(0.75);
    parties.forEach((p, i) => { lines.push({ d: branch(mx.y + mx.h, p, i), delay: 1.05 + i * 0.07 }); boxes.push(p); nodeDelay.push(1.5 + i * 0.07); });
  } else {
    parties.forEach((p, i) => { lines.push({ d: branch(46, p, i), delay: 0.3 + i * 0.1 }); boxes.push(p); nodeDelay.push(0.9 + i * 0.1); });
  }
  const rows = Math.ceil(PARTIES.length / 2);
  return { vb: `0 0 340 ${bottom + (rows - 1) * 44 + 42}`, boxes, lines, nodeDelay };
}

function Diagram({ withUs, vertical, offset }: { withUs: boolean; vertical: boolean; offset: number }) {
  const { vb, boxes, lines, nodeDelay } = layout(withUs, vertical);
  return (
    <svg viewBox={vb} className="h-auto w-full overflow-visible" style={{ fontFamily: FONT }}>
      {lines.map((l, i) => (
        <path key={i} d={l.d} pathLength={1} className="dg-line" fill="none" stroke="#000" strokeWidth={withUs ? 1.5 : 1.25}
          style={{ "--d": `${offset + l.delay}s` } as React.CSSProperties} />
      ))}
      {boxes.map((b, i) => (
        <g key={i} className={`dg-node ${vertical ? "dg-v" : ""}`} style={{ "--d": `${offset + nodeDelay[i]}s` } as React.CSSProperties}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} fill={b.strong ? NAVY : "#fff"} stroke={b.strong ? NAVY : "#000"} strokeWidth={b.strong ? 2 : 1.5} />
          {b.strong ? (
            // the full Medixis logo: white wordmark with the turquoise stroke
            <svg x={b.x + b.w * 0.12} y={b.y + (b.h - b.w * 0.76 * (140 / 1102)) / 2} width={b.w * 0.76} height={b.w * 0.76 * (140 / 1102)} viewBox="190 108 1102 140" role="img" aria-label="Medixis">
              <path d={WORD} fill="#fff" fillRule="evenodd" />
              <path d={ACCENT} fill="#00A6BC" fillRule="evenodd" />
            </svg>
          ) : (
            <text x={b.x + b.w / 2} y={b.y + b.h / 2} textAnchor="middle" dominantBaseline="central"
              fontSize={vertical ? 12 : 14} fontWeight={i === 0 ? 700 : 400} fill="#000">
              {b.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export default function ContactDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("play"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("play"); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const block = (withUs: boolean, offset: number, title: string, note: string) => (
    <figure className="rounded-[var(--radius-panel)] border border-black/15 bg-white p-5 md:p-8" style={{ fontFamily: FONT }}>
      <figcaption className="mb-5 text-left">
        <span className="block text-[1.05rem] font-bold text-black">{title}</span>
        <span className="block text-[0.95rem] text-black/70">{note}</span>
      </figcaption>
      <div className="hidden md:block"><Diagram withUs={withUs} vertical={false} offset={offset} /></div>
      <div className="mx-auto max-w-[22rem] md:hidden"><Diagram withUs={withUs} vertical offset={offset} /></div>
    </figure>
  );

  return (
    <div ref={ref} className="dg mx-auto mt-16 grid max-w-4xl gap-6">
      {block(false, 0, "Without an intermediary", "The clinic contacts and manages every party itself.")}
      {block(true, 1.6, "With Medixis", "One point of contact. We coordinate with everyone else.")}
      <p className="text-left text-[0.9rem] text-black/70" style={{ fontFamily: FONT }}>
        * Logistics and maintenance are agreed for each order. Your quotation states who is responsible for each stage; Medixis does not act as the importer.
      </p>
    </div>
  );
}

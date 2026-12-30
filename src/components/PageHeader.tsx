import Reveal from "./Reveal";

export default function PageHeader({ eyebrow, title, lead, children }: { eyebrow: string; title: React.ReactNode; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="on-dark relative mb-[clamp(4rem,8vw,7rem)] overflow-hidden bg-ink">
      <div className="container-content relative pb-20 pt-24 md:pb-28 md:pt-36">
        <Reveal>
          <p className="text-small font-semibold text-turquoise">{eyebrow}</p>
          <h1 className="text-h1 mt-5 max-w-[18ch] font-semibold text-white">{title}</h1>
          {lead && <p className="text-lead mt-8 max-w-[38rem] text-on-dark-muted">{lead}</p>}
          {children}
        </Reveal>
      </div>
    </header>
  );
}

export function Chapter({
  id, eyebrow, title, children, tone = "white",
}: { id: string; eyebrow?: string; title: React.ReactNode; children?: React.ReactNode; tone?: "white" | "mist" | "ink" }) {
  const bg = tone === "white" ? "" : "navy on-dark";
  return (
    <section aria-labelledby={id} className={`chapter ${bg}`}>
      <div className="container-content">
        <Reveal>
          {eyebrow && <p className={`text-small font-semibold ${tone === "ink" ? "text-accent-on-dark" : "text-accent"}`}>{eyebrow}</p>}
          <h2 id={id} className={`text-h2 mt-4 max-w-[20ch] ${tone === "ink" ? "text-on-dark" : ""}`}>{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

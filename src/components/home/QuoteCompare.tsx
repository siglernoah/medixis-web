/**
 * Hero visual: an illustrative comparison of three supplier quotes. Clearly labelled "Example".
 * No prices, warranty lengths or supplier names: longer bar = better on that criterion.
 * Pure CSS animation (rows, bars, then the pick); final state under reduced motion.
 */
const suppliers = ["Supplier A", "Supplier B", "Supplier C"];
const rows = [
  { label: "Price", scores: [0.62, 0.92, 0.45], best: 1 },
  { label: "Warranty", scores: [0.55, 0.72, 0.94], best: 2 },
  { label: "Service", scores: [0.7, 0.9, 0.5], best: 1 },
  { label: "Delivery", scores: [0.93, 0.66, 0.58], best: 0 },
];
const PICK = 1;
const word = (s: number) => (s >= 0.85 ? "strong" : s >= 0.6 ? "good" : "fair");

export default function QuoteCompare() {
  return (
    <figure className="relative rounded-[var(--radius-panel)] border border-line bg-paper-raised p-5 shadow-[0_1px_0_rgb(6_13_23/0.04),0_24px_60px_-30px_rgb(6_13_23/0.25)] sm:p-7">
      <figcaption className="flex items-start justify-between gap-4">
        <div>
          <p className="text-small text-muted">Ultrasound system</p>
          <p className="font-display text-[1.0625rem] font-semibold text-ink">Three quotes, side by side</p>
        </div>
        <span className="shrink-0 rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-accent-strong">
          Example
        </span>
      </figcaption>

      <table className="mt-5 w-full table-fixed border-separate border-spacing-0 text-left">
        <caption className="sr-only">Example only: an illustrative comparison of three supplier quotes, not real suppliers or offers.</caption>
        <colgroup>
          <col className="w-[22%]" />
          <col /><col /><col />
        </colgroup>
        <thead>
          <tr>
            <td />
            {suppliers.map((s, i) => (
              <th key={s} scope="col" className={`relative rounded-t-xl px-1.5 pb-3 pt-2 text-center text-[0.8125rem] font-semibold text-ink sm:px-2.5 ${i === PICK ? "qc-tint" : ""}`}>
                {s.replace("Supplier ", "")}
                <span className="sr-only">{s}</span>
                <span aria-hidden="true" className="block text-[0.6875rem] font-normal text-muted">Supplier</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={r.label} className="qc-row" style={{ "--i": ri } as React.CSSProperties}>
              <th scope="row" className="border-t border-line py-3.5 pr-2 text-[0.8125rem] font-semibold text-ink">{r.label}</th>
              {r.scores.map((sc, si) => (
                <td key={si} className={`border-t border-line px-1.5 py-3.5 sm:px-2.5 ${si === PICK ? "qc-tint" : ""} ${si === PICK && ri === rows.length - 1 ? "rounded-b-xl" : ""}`}>
                  <div className="qc-bar h-1.5 overflow-hidden rounded-full bg-ink/[0.07]" aria-hidden="true">
                    <span className={`block h-full rounded-full ${si === r.best ? "bg-accent" : "bg-ink/35"}`} style={{ width: `${sc * 100}%`, "--i": ri } as React.CSSProperties} />
                  </div>
                  <span className={`mt-1.5 block h-4 text-[0.6875rem] font-semibold leading-4 text-accent-strong ${si === r.best ? "qc-best" : "invisible"}`} style={{ "--i": ri } as React.CSSProperties} aria-hidden="true">
                    Best
                  </span>
                  <span className="sr-only">{word(sc)}{si === r.best ? ", best of the three" : ""}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <p className="qc-pick mt-4 flex items-center gap-2.5 border-t border-line pt-4 text-[0.9375rem] text-ink">
        <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-white">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.2l2.3 2.3 4.7-5" /></svg>
        </span>
        <span><span className="font-semibold">You choose.</span> <span className="text-muted">Medixis never sends you a bill.</span></span>
      </p>
    </figure>
  );
}

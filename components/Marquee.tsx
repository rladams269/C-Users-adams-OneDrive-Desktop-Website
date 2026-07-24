import { marqueeItems } from "@/lib/site";

/**
 * Infinite horizontal marquee of client-type labels. The track holds two copies
 * of the list and translates -50% so the loop is seamless. Pauses on hover.
 */
export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section aria-label="Industries we serve" className="border-y border-slate-100 bg-slate-50/60 py-8">
      <p className="container-site mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-slate">
        Trusted across value-added food operations
      </p>
      <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-14 pr-14 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {items.map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="whitespace-nowrap text-lg font-semibold text-brand-slate/80"
              aria-hidden={i >= marqueeItems.length}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

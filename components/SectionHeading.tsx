import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
};

/** Consistent eyebrow + headline + subtitle block used above each section. */
export function SectionHeading({ eyebrow, title, subtitle, align = "center" }: Props) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <Reveal>
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="heading-xl mt-3 text-3xl leading-tight sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-lg text-brand-slate">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}

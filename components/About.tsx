import Image from "next/image";
import { Check } from "lucide-react";
import { aboutBullets, site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-slate-50/60 py-24 sm:py-32">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Photo */}
        <Reveal className="order-1 lg:order-none" y={32}>
          <div className="relative mx-auto max-w-md">
            <div className="brand-gradient absolute -inset-3 rounded-3xl opacity-20 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-100 shadow-soft-lg">
              <Image
                src="/founder.svg"
                alt="Portrait of the founder — placeholder image"
                width={640}
                height={720}
                unoptimized
                className="h-full w-full object-cover"
                priority={false}
              />
            </div>
          </div>
        </Reveal>

        {/* Bio */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="About"
            title={
              <>
                Decades on the floor,<br />
                <span className="brand-gradient-text">now in your corner</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-brand-slate">
              {site.name} was founded on a simple belief: the biggest wins in food
              manufacturing come from people who have actually run the lines. After
              decades leading fruit &amp; vegetable processing operations — for
              processors, convenience stores, and school-lunch programs — our
              founder now packages that hard-won experience as advisory services.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-lg text-brand-slate">
              The result is AI and automation guidance grounded in reality: what
              actually moves yield, tames labor, and ships more product per shift —
              and what&apos;s just a shiny distraction.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-3">
            {aboutBullets.map((bullet, i) => (
              <Reveal as="li" key={bullet} delay={0.2 + i * 0.06} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-brand-green">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-brand-ink">{bullet}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

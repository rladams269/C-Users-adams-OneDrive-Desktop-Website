"use client";

import { motion, useReducedMotion } from "framer-motion";
import { processSteps } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  const reduce = useReducedMotion();

  return (
    <section id="process" className="scroll-mt-24 bg-slate-50/60 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="Process"
          title={
            <>
              A clear path from <span className="brand-gradient-text">floor to finished gains</span>
            </>
          }
          subtitle="Four steps, run with your team. Every engagement ends with numbers you can defend and a playbook that outlives the project."
        />

        <ol className="relative mt-16 grid gap-8 md:grid-cols-4">
          {/* Connector line (desktop) */}
          <div
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-brand-blue/30 via-brand-accent/40 to-brand-green/40 md:block"
            aria-hidden="true"
          />
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.step}
                className="relative"
                initial={{ opacity: 0, y: reduce ? 0 : 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative z-10 mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-100 bg-white text-brand-accent shadow-soft">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="mb-1 text-sm font-bold tracking-widest text-brand-green">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-brand-ink">{step.title}</h3>
                <p className="mt-2 text-brand-slate">{step.description}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

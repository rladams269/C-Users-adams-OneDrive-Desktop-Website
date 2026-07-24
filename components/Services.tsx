"use client";

import { motion, useReducedMotion } from "framer-motion";
import { services } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Practical AI, wired into <span className="brand-gradient-text">how your plant runs</span>
            </>
          }
          subtitle="Focused engagements that turn plant-floor experience into measurable operational gains — no science projects, no shelfware."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                className="card group hover:-translate-y-1 hover:border-brand-accent/30 hover:shadow-soft-lg"
                initial={{ opacity: 0, y: reduce ? 0 : 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent transition-colors duration-300 group-hover:bg-brand-accent group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-brand-ink">{service.title}</h3>
                <p className="mt-3 text-brand-slate">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

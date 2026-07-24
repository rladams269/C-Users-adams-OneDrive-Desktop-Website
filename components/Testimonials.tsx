"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  const reduce = useReducedMotion();

  return (
    <section aria-label="Testimonials" className="py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              What operators <span className="brand-gradient-text">say</span>
            </>
          }
          subtitle="Placeholder quotes — swap in real testimonials as engagements wrap."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name + i}
              className="card flex flex-col justify-between hover:-translate-y-1 hover:shadow-soft-lg"
              initial={{ opacity: 0, y: reduce ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Quote className="h-8 w-8 text-brand-green/40" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-brand-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-slate-100 pt-4">
                <div className="font-semibold text-brand-ink">{t.name}</div>
                <div className="text-sm text-brand-slate">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award } from "lucide-react";
import { stats } from "@/lib/site";
import { Counter } from "./Counter";
import { SectionHeading } from "./SectionHeading";

export function Results() {
  const reduce = useReducedMotion();

  return (
    <section id="results" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="Results"
          title={
            <>
              Outcomes worth <span className="brand-gradient-text">putting on the wall</span>
            </>
          }
          subtitle="Representative results from value-added food operations. Your numbers will be your own — but this is the shape of the wins we chase."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-soft"
              initial={{ opacity: 0, y: reduce ? 0 : 28, scale: reduce ? 1 : 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mx-auto mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="brand-gradient-text text-5xl font-bold tracking-tight">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </div>
              <p className="mt-3 text-sm font-medium text-brand-slate">{stat.label}</p>
              <div className="brand-gradient absolute inset-x-0 bottom-0 h-1 opacity-70" aria-hidden="true" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

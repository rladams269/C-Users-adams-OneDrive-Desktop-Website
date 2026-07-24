"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32"
    >
      {/* Animated background accents */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-backdrop absolute inset-0" />
        <div
          className={`absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-accent/25 blur-3xl ${
            reduce ? "" : "animate-blob"
          }`}
        />
        <div
          className={`absolute right-0 top-24 h-80 w-80 rounded-full bg-brand-green/25 blur-3xl ${
            reduce ? "" : "animate-blob"
          }`}
          style={{ animationDelay: "-6s" }}
        />
        <div
          className={`absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-brand-blue/20 blur-3xl ${
            reduce ? "" : "animate-blob"
          }`}
          style={{ animationDelay: "-12s" }}
        />
      </div>

      <motion.div
        className="container-site relative"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={item} className="mb-6 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-1.5 text-xs font-semibold text-brand-slate backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-brand-green" />
            {site.trustLine}
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="heading-xl mx-auto max-w-4xl text-center text-4xl leading-[1.05] sm:text-6xl md:text-7xl"
        >
          Eliminate the busywork.
          <br />
          <span className="brand-gradient-text">Unlock the yield.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-center text-lg text-brand-slate sm:text-xl"
        >
          {site.name} helps food &amp; produce processing operations implement AI
          and automation that cut wasted time and cost — guided by decades of
          hands-on plant leadership, not slideware.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a href={site.bookingUrl} className="btn-primary brand-gradient w-full sm:w-auto">
            Book a Call
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#services" className="btn-secondary w-full sm:w-auto">
            See Services
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export function CTABand() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-site">
        <Reveal>
          <div className="brand-gradient relative overflow-hidden rounded-3xl px-8 py-16 text-center shadow-soft-lg sm:px-16 sm:py-20">
            {/* Decorative accents */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />

            <h2 className="relative mx-auto max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
              Ready to eliminate the busywork?
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/85">
              Let&apos;s find the highest-ROI automation and process wins hiding in
              your operation — and put a number on them.
            </p>
            <div className="relative mt-9 flex justify-center">
              <a
                href={site.bookingUrl}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-brand-blue shadow-soft transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-soft-lg"
              >
                Book a Call
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

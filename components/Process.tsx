"use client";

import { processSteps } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { useBooking } from "@/lib/booking-context";

export function Process() {
  const { openBooking } = useBooking();

  return (
    <section id="process" className="mt-16 bg-navy text-cream">
      <div className="container-max py-22 md:py-27.5">
        <Reveal>
          <div className="mb-13 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="mb-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">
                How it works
              </div>
              <h2 className="text-display-lg max-w-lg font-display font-bold text-white [text-wrap:balance]">
                From first call to live site in four simple steps.
              </h2>
            </div>
            <a
              href="#book"
              onClick={openBooking}
              className="inline-flex items-center gap-2.25 rounded-full bg-accent px-6.5 py-3.75 text-base font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Start step one
              <span aria-hidden>→</span>
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 border-t border-white/14 sm:grid-cols-2 md:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.number} delay={Math.min(i * 0.08, 0.24)}>
              <div
                className={`h-full border-white/14 py-7.5 md:border-r md:px-6.5 md:first:pl-0 md:last:border-r-0 md:last:pr-0 ${
                  i % 2 === 0 ? "sm:border-r" : ""
                }`}
              >
                <div className="mb-4.5 font-display text-lg font-bold text-accent">
                  {step.number}
                </div>
                <h3 className="mb-2.5 font-display text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="max-w-56 text-[15px] leading-relaxed text-[#a9bcc8]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

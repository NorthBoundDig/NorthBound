"use client";

import { Reveal } from "@/components/Reveal";
import { useBooking } from "@/lib/booking-context";

export function CTABand() {
  const { openBooking } = useBooking();

  return (
    <section id="book" className="container-max pb-22.5 pt-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[24px] bg-accent px-8 py-18 text-center text-white md:px-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-15 h-60 w-60 rounded-full bg-white/12"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-12.5 -top-22.5 h-60 w-60 rounded-full bg-white/10"
          />
          <div className="relative">
            <h2 className="text-display-cta mx-auto max-w-160 font-display font-bold [text-wrap:balance]">
              Ready for a website that works as hard as you do?
            </h2>
            <p className="mx-auto mt-5 max-w-120 text-lg leading-relaxed text-white/92">
              Book a free, no-pressure call. We&rsquo;ll map out the fastest
              path to a site you&rsquo;re proud of.
            </p>
            <a
              href="#book"
              onClick={openBooking}
              className="mt-8.5 inline-flex items-center gap-2.5 rounded-full bg-navy px-8.5 py-4.5 text-[17px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-800"
            >
              Book your free call
              <span aria-hidden>→</span>
            </a>
            <div className="mt-4.5 text-[14.5px] text-white/85">
              No commitment · Reply within 24 hours
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

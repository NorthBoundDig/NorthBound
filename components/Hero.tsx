"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useBooking } from "@/lib/booking-context";
import apertureHero from "@/public/work/aperture-hero.png";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { openBooking } = useBooking();

  const fadeUp = (delay: number) => ({
    initial: shouldReduceMotion ? undefined : { opacity: 0, y: 22 },
    animate: shouldReduceMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section id="top" className="pb-10 pt-14 md:pt-18.5">
      <div className="container-max grid grid-cols-1 items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-15">
        <div>
          <motion.div
            {...fadeUp(0)}
            className="mb-6.5 inline-flex items-center gap-2.25 rounded-full bg-navy/6 px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#3c5666]"
          >
            <span className="h-1.75 w-1.75 rounded-full bg-accent" />
            Website design for any business
          </motion.div>

          <motion.h1
            {...fadeUp(0.06)}
            className="text-hero font-display font-bold text-navy [text-wrap:balance]"
          >
            A{" "}
            <span className="font-serif-accent text-[1.08em] italic font-normal text-accent">
              timeless
            </span>{" "}
            website, built in a fraction of the time.
          </motion.h1>

          <motion.p
            {...fadeUp(0.12)}
            className="mt-6 max-w-md text-lg leading-relaxed text-[#3c5666]"
          >
            Northbound Digital helps business owners turn visitors into
            customers — without losing weeks to the build. Coaching,
            templates, and done-for-you sites for any industry.
          </motion.p>

          <motion.div
            {...fadeUp(0.18)}
            className="mt-8.5 flex flex-wrap items-center gap-4"
          >
            <a
              href="#book"
              onClick={openBooking}
              className="inline-flex items-center gap-2.25 rounded-full bg-accent px-7 py-4 text-base font-semibold text-white shadow-[0_12px_30px_-10px_rgba(207,107,68,0.6)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Book a free call
              <span aria-hidden>→</span>
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2.25 rounded-full border-[1.5px] border-navy/18 px-5.5 py-4 text-base font-semibold text-navy transition-colors hover:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              See our work
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.3)}
            className="mt-9.5 flex items-center gap-5.5 text-[14.5px] text-[#3c5666]"
          >
            <div className="flex">
              <span className="h-8.5 w-8.5 rounded-full border-2 border-cream bg-navy" />
              <span className="-ml-3 h-8.5 w-8.5 rounded-full border-2 border-cream bg-accent" />
              <span className="-ml-3 h-8.5 w-8.5 rounded-full border-2 border-cream bg-[#7c93a1]" />
            </div>
            <span>
              <strong className="text-navy">120+ business owners</strong>{" "}
              launched with confidence
            </span>
          </motion.div>
        </div>

        <motion.div
          {...fadeUp(0.2)}
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 26 }}
          className="relative"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-5.5 -top-5.5 h-32.5 w-32.5 rounded-full bg-accent/14 blur-[4px]"
          />
          <div className="relative overflow-hidden rounded-[18px] border border-navy/8 bg-white shadow-[0_40px_80px_-30px_rgba(14,35,52,0.45)]">
            <div className="flex items-center gap-1.75 bg-navy px-4 py-3.25">
              <span className="h-2.75 w-2.75 rounded-full bg-accent" />
              <span className="h-2.75 w-2.75 rounded-full bg-[#e7c45f]" />
              <span className="h-2.75 w-2.75 rounded-full bg-[#6fae8f]" />
              <span className="ml-3 h-5 flex-1 rounded-[6px] bg-white/12" />
            </div>
            <div className="relative flex h-77.5 flex-col overflow-hidden bg-white font-body sm:h-92">
              <div className="z-3 flex items-center justify-between bg-white px-5.5 py-3.5">
                <span className="font-serif-accent text-lg tracking-[1px] text-[#1a1a1a] sm:text-xl">
                  APER<span className="text-[#c1483a]">TURE</span>
                </span>
                <div className="hidden items-center gap-4 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#2b2b2b] md:flex">
                  <span className="border-b-2 border-[#c1483a] pb-1 text-[#c1483a]">
                    Home
                  </span>
                  <span>Gallery</span>
                  <span>About</span>
                  <span>Contact</span>
                </div>
              </div>
              <div className="relative flex-1 overflow-hidden">
                <Image
                  src={apertureHero}
                  alt="Manhattan Bridge viewed from a Brooklyn street"
                  fill
                  sizes="(min-width: 768px) 530px, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />
                <div className="relative flex h-full flex-col justify-center px-5.5 pb-4.5">
                  <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#d9694f]">
                    Freelance Photographer
                  </span>
                  <h4 className="mt-2.5 font-serif-accent text-[26px] font-normal leading-[1.05] text-white sm:text-[34px]">
                    Capturing Light,
                    <br />
                    Framing Moments
                  </h4>
                  <p className="mt-2.5 hidden max-w-60 text-[11px] leading-relaxed text-white/70 sm:block">
                    Portrait, editorial, and landscape photography based in
                    the city, available worldwide.
                  </p>
                  <span className="mt-4 w-fit border border-white/70 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-white">
                    View Gallery
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

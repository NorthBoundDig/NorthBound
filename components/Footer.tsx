"use client";

import { socials } from "@/lib/data";
import { useBooking } from "@/lib/booking-context";

export function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer className="bg-navy text-[#a9bcc8]">
      <div className="container-max flex flex-wrap items-start justify-between gap-10 py-13.5">
        <div className="max-w-75">
          <a
            href="#top"
            className="mb-3.5 flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
          >
            <span className="flex h-6.5 w-6.5 items-center justify-center rounded-[7px] bg-accent text-sm text-white">
              ↑
            </span>
            Northbound<span className="text-accent">.</span>
          </a>
          <p className="text-[15px] leading-relaxed">
            Timeless websites that turn visitors into customers — for any
            business, built in a fraction of the time.
          </p>
        </div>

        <div className="flex flex-wrap gap-16">
          <div className="grid gap-2.75 text-[15px]">
            <span className="mb-1 text-[13px] uppercase tracking-[0.06em] text-[#5d7585]">
              Explore
            </span>
            <a href="#services" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#work" className="transition-colors hover:text-white">
              Work
            </a>
            <a href="#process" className="transition-colors hover:text-white">
              Process
            </a>
          </div>
          <div className="grid gap-2.75 text-[15px]">
            <span className="mb-1 text-[13px] uppercase tracking-[0.06em] text-[#5d7585]">
              Connect
            </span>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={openBooking}
              className="cursor-pointer text-left transition-colors hover:text-white"
            >
              Book a call
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-max flex flex-wrap justify-between gap-3 py-5 text-[13.5px] text-[#5d7585]">
          <span>© {new Date().getFullYear()} Northbound Digital. All rights reserved.</span>
          <span>@north.bound.digital</span>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/lib/data";
import { useBooking } from "@/lib/booking-context";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/8 bg-cream/82 backdrop-blur-md">
      <div className="container-max flex items-center justify-between gap-6 py-4.5">
        <Link
          href="#top"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-navy"
        >
          <span className="flex h-6.5 w-6.5 items-center justify-center rounded-[7px] bg-navy text-sm text-cream">
            ↑
          </span>
          Northbound<span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-7.5 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-navy/78 transition-colors hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={openBooking}
            className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.75 text-[15px] font-semibold text-cream transition-colors hover:bg-navy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Book a call
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:hidden"
        >
          <span
            className={`block h-0.5 w-6 bg-navy transition-transform duration-300 ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-navy transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-navy transition-transform duration-300 ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 top-full bg-cream pb-10 pt-6 shadow-lg md:hidden"
          >
            <nav className="container-max flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-3xl font-semibold text-navy"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#book"
                onClick={(e) => {
                  setMenuOpen(false);
                  openBooking(e);
                }}
                className="mt-2 inline-flex w-fit items-center rounded-full bg-navy px-6 py-3 text-base font-semibold text-cream"
              >
                Book a call
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

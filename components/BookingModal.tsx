"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";
import { useBooking } from "@/lib/booking-context";

const EMAIL_PATTERN = /.+@.+\..+/;
const FORMSPREE_FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "xvzjvbqk";

const guarantees = [
  "30-minute discovery call",
  "No pressure, no commitment",
  "A clear plan to move forward",
];

export function BookingModal() {
  const { isOpen, closeBooking } = useBooking();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeBooking]);

  return (
    <AnimatePresence>
      {isOpen && <BookingModalCard onClose={closeBooking} />}
    </AnimatePresence>
  );
}

function BookingModalCard({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [showError, setShowError] = useState(false);
  const [state, submitToFormspree] = useForm(FORMSPREE_FORM_ID);

  const firstName = name.trim().split(/\s+/)[0] || "there";

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const isValid = name.trim() && EMAIL_PATTERN.test(email) && message.trim();
    if (!isValid) {
      e.preventDefault();
      setShowError(true);
      return;
    }
    setShowError(false);
    submitToFormspree(e);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Book a call"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-90 overflow-y-auto bg-navy/55 backdrop-blur-sm"
    >
      <div className="flex min-h-full items-center justify-center p-6">
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid w-full max-w-230 grid-cols-1 overflow-hidden rounded-[22px] bg-cream-soft shadow-[0_40px_90px_-30px_rgba(14,35,52,0.6)] md:grid-cols-[0.82fr_1fr]"
        >
        {/* Left brand panel */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-navy px-8.5 py-10 text-cream">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-17.5 -left-12.5 h-50 w-50 rounded-full bg-accent/18"
          />
          <div className="relative">
            <div className="flex items-center gap-2.5 font-display text-[19px] font-bold tracking-tight">
              <span className="flex h-6.5 w-6.5 items-center justify-center rounded-[7px] bg-accent text-sm text-white">
                ↑
              </span>
              Northbound<span className="text-accent">.</span>
            </div>
            <h3 className="mt-7.5 font-display text-[28px] font-bold leading-[1.08] tracking-tight sm:text-[30px]">
              Let&rsquo;s book your free call.
            </h3>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[#a9bcc8]">
              Tell us a little about your business and we&rsquo;ll be in touch
              within 24 hours to find a time.
            </p>
          </div>
          <div className="relative mt-8.5 grid gap-3">
            {guarantees.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 text-[14.5px] text-[#cdd9e0]"
              >
                <span className="text-accent">✓</span> {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right form panel */}
        <div className="relative px-9 py-9.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="absolute right-5 top-5 flex h-8.5 w-8.5 items-center justify-center rounded-full bg-navy/7 text-lg text-navy transition-colors hover:bg-navy/14"
          >
            ×
          </button>

          {state.succeeded ? (
            <div className="flex min-h-85 flex-col items-center justify-center px-2.5 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-[30px] text-white">
                ✓
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-navy">
                You&rsquo;re all set, {firstName}!
              </h3>
              <p className="mt-3 max-w-85 text-[15.5px] leading-relaxed text-[#5d7585]">
                Thanks for reaching out. We&rsquo;ve got your details and will
                reply within 24 hours to lock in your call.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6.5 rounded-full bg-navy px-6.5 py-3.25 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800"
              >
                Done
              </button>
            </div>
          ) : (
            <div>
              <h3 className="mb-1 font-display text-[23px] font-bold tracking-tight text-navy">
                Your details
              </h3>
              <p className="mb-5.5 text-sm text-[#5d7585]">
                All fields with * are required.
              </p>
              <form onSubmit={onSubmit} className="grid gap-4">
                <div className="grid grid-cols-1 gap-3.25 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-[13px] font-semibold text-navy">
                    Name *
                    <input
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Smith"
                      className="rounded-[11px] border-[1.5px] border-navy/16 bg-white px-3.25 py-3 font-body text-[15px] text-navy outline-none transition-colors focus:border-accent"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[13px] font-semibold text-navy">
                    Email *
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@email.com"
                      className="rounded-[11px] border-[1.5px] border-navy/16 bg-white px-3.25 py-3 font-body text-[15px] text-navy outline-none transition-colors focus:border-accent"
                    />
                    <ValidationError
                      field="email"
                      errors={state.errors}
                      className="text-[13px] font-medium text-[#c0392b]"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-1 gap-3.25 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-[13px] font-semibold text-navy">
                    Business name
                    <input
                      name="business"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Acme Co."
                      className="rounded-[11px] border-[1.5px] border-navy/16 bg-white px-3.25 py-3 font-body text-[15px] text-navy outline-none transition-colors focus:border-accent"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[13px] font-semibold text-navy">
                    Phone
                    <input
                      name="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+27 ..."
                      className="rounded-[11px] border-[1.5px] border-navy/16 bg-white px-3.25 py-3 font-body text-[15px] text-navy outline-none transition-colors focus:border-accent"
                    />
                  </label>
                </div>
                <label className="grid gap-1.5 text-[13px] font-semibold text-navy">
                  What do you need? *
                  <textarea
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="A new website for my business, a redesign, online bookings..."
                    rows={3}
                    className="resize-y rounded-[11px] border-[1.5px] border-navy/16 bg-white px-3.25 py-3 font-body text-[15px] text-navy outline-none transition-colors focus:border-accent"
                  />
                </label>
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />
                <input
                  type="hidden"
                  name="_subject"
                  value={`New booking request from ${name || "your website"}`}
                  readOnly
                />
                {showError && (
                  <div className="text-[13.5px] font-medium text-[#c0392b]">
                    Please fill in your name, a valid email, and what you need.
                  </div>
                )}
                <ValidationError
                  errors={state.errors}
                  className="text-[13.5px] font-medium text-[#c0392b]"
                />
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="mt-1 rounded-full bg-accent py-4 text-base font-bold text-white shadow-[0_12px_30px_-12px_rgba(207,107,68,0.7)] transition-transform hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {state.submitting ? "Sending…" : "Request my free call →"}
                </button>
                <p className="text-center text-[12.5px] text-[#90a1ac]">
                  We&rsquo;ll never share your information.
                </p>
              </form>
            </div>
          )}
        </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

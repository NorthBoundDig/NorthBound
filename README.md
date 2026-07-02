# Northbound Digital

Marketing + booking site for Northbound Digital, a web design studio. Every
"Book a call" button opens a booking modal where visitors leave their
contact details and project need — submissions are emailed to you via
Formspree.

Tagline: **"Your growth, headed north."**

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** — theme tokens defined in [`app/globals.css`](app/globals.css) via `@theme`
- **Framer Motion** — scroll reveals, modal transitions, mobile menu
- **next/font** — Bricolage Grotesque (display), Hanken Grotesk (body), Instrument Serif / Cormorant Garamond / Sacramento (accents used in the portfolio mockups)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Setting up the booking form

Booking submissions are sent with [Formspree](https://formspree.io) via the
[`@formspree/react`](https://github.com/formspree/formspree-js) `useForm`
hook (see [`components/BookingModal.tsx`](components/BookingModal.tsx)) —
no server-side code required.

The site currently points at form ID `xvzjvbqk`. To switch to a different
Formspree form later:

1. Go to [formspree.io](https://formspree.io), sign in, and create/open a
   form — note its ID (the part after `/f/` in its endpoint URL).
2. Copy [`.env.example`](.env.example) to `.env.local` and set
   `NEXT_PUBLIC_FORMSPREE_FORM_ID` to that ID.
3. Restart `npm run dev` (or redeploy) so the new env var is picked up.

Formspree's free tier includes 50 submissions/month; if you outgrow it,
their paid plans lift the cap.

## Project structure

```
app/
  layout.tsx           Root layout, fonts, SEO metadata, BookingProvider
  page.tsx              Section composition
  globals.css           Color + type tokens, marquee keyframes, reduced-motion handling
components/
  Header.tsx             Sticky nav, mobile menu, "Book a call"
  Hero.tsx                Headline + Atelier Vesper mockup panel
  Stats.tsx               Stats band (businesses launched, turnaround, etc.)
  Services.tsx            Three service offerings
  SelectedWork.tsx         2x2 portfolio grid
  work/                    Individual portfolio mockup cards (Meridian, Chloe, Tidewater, Stillwater)
  Process.tsx              Four-step process
  WhyUs.tsx                 "Why Northbound" section
  CTABand.tsx               Closing CTA
  Footer.tsx                Footer
  BookingModal.tsx           The booking form + success state
  Reveal.tsx                 Scroll-triggered fade/slide-up helpers (respects prefers-reduced-motion)
lib/
  data.ts                All copy — nav links, services, process steps, stats
  booking-context.tsx     React context that opens/closes the booking modal from anywhere
public/work/               Portfolio mockup images (Meridian hero photo, Chloe logo)
```

## Editing content

Nearly all copy (nav links, services, process steps, stats, why-us bullets,
socials, contact email) lives in [`lib/data.ts`](lib/data.ts).

## Design tokens

Colors and fonts are centralized in `app/globals.css`:

- `--navy` `#0e2334` — ink / primary text / dark panels
- `--navy-800` `#13202b` — deeper ink, hover states
- `--accent` `#cf6b44` — terracotta accent (buttons, highlights)
- `--cream` `#f4eee2` — page background
- `--cream-soft` `#f6efe3` — modal surface
- `--cream-card` `#fbf7ef` — light card surfaces

These map to Tailwind utilities automatically (`bg-navy`, `text-accent`,
`font-display`, `font-body`, etc.) via Tailwind v4's `@theme inline` block —
no `tailwind.config.js` needed.

## Scripts

```bash
npm run dev     # start dev server
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

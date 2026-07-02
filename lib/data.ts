export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
];

export type Service = {
  id: string;
  name: string;
  description: string;
  icon: string;
  variant: "light" | "dark";
};

export const services: Service[] = [
  {
    id: "coaching",
    name: "Coaching courses",
    description:
      "Learn to build and manage your own site, step by step. Confidence to update it yourself — no developer on retainer.",
    icon: "◎",
    variant: "light",
  },
  {
    id: "templates",
    name: "Website templates",
    description:
      "Plug-and-play designs engineered to convert. Make it yours in an afternoon and launch the same week.",
    icon: "▦",
    variant: "dark",
  },
  {
    id: "done-for-you",
    name: "Done-for-you sites",
    description:
      "Full landing pages with built-in booking tracking — so you can follow every enquiry and tell your story in one place.",
    icon: "✦",
    variant: "light",
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Book a call",
    description:
      "We learn your business, your goals, and what your customers need to see.",
  },
  {
    number: "02",
    title: "Pick your path",
    description:
      "Coaching, a template, or done-for-you — whatever fits your time and budget.",
  },
  {
    number: "03",
    title: "We build fast",
    description:
      "A timeless, conversion-focused site — delivered in a fraction of the usual time.",
  },
  {
    number: "04",
    title: "Launch & track",
    description:
      "Go live, manage your bookings in one place, and grow with confidence.",
  },
];

export const statsBand = [
  { value: "120+", label: "Businesses launched" },
  { value: "2 wks", label: "Average turnaround" },
  { value: "40 hrs", label: "Saved per project", accent: true },
  { value: "Any", label: "Industry — no niche limits" },
];

export type WhyItem = {
  title: string;
  description: string;
};

export const whyItems: WhyItem[] = [
  {
    title: "Fast by design",
    description: "Streamlined process means your site is live in weeks, not months.",
  },
  {
    title: "Built to convert",
    description: "Every page is designed to turn visitors into paying customers.",
  },
  {
    title: "Yours to keep",
    description: "Booking tracking and tools so you stay in control after launch.",
  },
];

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/north.bound.digital/" },
];

export const contactEmail = "hello@northbounddigital.com";

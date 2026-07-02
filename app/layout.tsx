import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  Instrument_Serif,
  Cormorant_Garamond,
  Sacramento,
} from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/lib/booking-context";
import { BookingModal } from "@/components/BookingModal";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const sacramento = Sacramento({
  variable: "--font-sacramento",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const siteUrl = "https://northbounddigital.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Northbound Digital — Your growth, headed north.",
    template: "%s — Northbound Digital",
  },
  description:
    "Northbound Digital helps business owners turn visitors into customers with timeless websites built in a fraction of the time. Book a free call to get started.",
  keywords: [
    "web design studio",
    "website booking",
    "small business website",
    "web development",
    "Northbound Digital",
  ],
  authors: [{ name: "Northbound Digital" }],
  openGraph: {
    title: "Northbound Digital — Your growth, headed north.",
    description:
      "Timeless websites that turn visitors into customers — for any business, built in a fraction of the time.",
    url: siteUrl,
    siteName: "Northbound Digital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Northbound Digital — Your growth, headed north.",
    description:
      "Timeless websites that turn visitors into customers — for any business, built in a fraction of the time.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e2334",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${hanken.variable} ${instrumentSerif.variable} ${cormorant.variable} ${sacramento.variable}`}
    >
      <body className="min-h-full flex flex-col bg-cream text-navy font-body antialiased">
        <BookingProvider>
          {children}
          <BookingModal />
        </BookingProvider>
      </body>
    </html>
  );
}

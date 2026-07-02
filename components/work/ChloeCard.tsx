import Image from "next/image";
import chloeLogo from "@/public/work/chloe-logo.jpg";
import { BrowserChrome } from "./BrowserChrome";
import { WorkCaption } from "./WorkCaption";

const marqueeItems = [
  "Builder Gel",
  "Nail Extensions",
  "Gel Toes",
  "Detailed Nail Art",
  "Charms & Stickers",
];

export function ChloeCard() {
  return (
    <article>
      <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_24px_50px_-30px_rgba(14,35,52,0.4)]">
        <BrowserChrome
          url="nailsbychloe.co.za"
          bg="#EFE7DD"
          border="#E2D5C8"
          urlColor="#A88E7E"
        />
        <div className="relative flex h-[300px] flex-col overflow-hidden bg-[#FAF5EF] text-[#4A3B31] sm:h-[340px]">
          <div className="flex items-center justify-between px-5.5 py-3.5">
            <span className="font-script text-2xl leading-none text-[#6E5749]">
              Nails by Chloe
            </span>
            <div className="hidden items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.06em] text-[#6B5A4E] sm:flex">
              <span>Services</span>
              <span>Gallery</span>
              <span className="rounded-full bg-[#6E5749] px-3.25 py-1.5 font-semibold text-white">
                Book now
              </span>
            </div>
          </div>
          <div className="grid flex-1 grid-cols-[1.05fr_0.95fr] items-center gap-3.5 px-5.5 pb-4.5">
            <div>
              <span className="inline-block rounded-full border border-[#A88E7E]/40 px-2.75 py-1 text-[9px] uppercase tracking-[0.24em] text-[#A88E7E]">
                Port Elizabeth
              </span>
              <h4 className="mt-3 font-cormorant text-[28px] font-light leading-[0.98] text-[#4A3B31] sm:text-[38px]">
                Nails made
                <br />
                <span className="italic text-[#6E5749]">just for you</span>
              </h4>
              <p className="mt-1.5 font-script text-xl leading-none text-[#C9A99A]">
                by Chloe Blom
              </p>
              <span className="mt-4 block w-fit rounded-full bg-[#6E5749] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                Book an appointment
              </span>
            </div>
            <div className="relative flex h-[180px] items-center justify-center sm:h-[240px]">
              <div className="absolute inset-x-1 inset-y-2 rounded-t-[130px] rounded-b-xl bg-[#EADCD0]" />
              <div className="relative h-full w-full overflow-hidden rounded-t-[124px] rounded-b-[10px] bg-[#F3ECE0] shadow-[0_18px_36px_-20px_rgba(110,87,73,0.5)]">
                <Image
                  src={chloeLogo}
                  alt="Nails by Chloe"
                  fill
                  sizes="(min-width: 640px) 200px, 40vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
          <div className="overflow-hidden whitespace-nowrap bg-[#6E5749] py-1.75 font-cormorant text-xs italic tracking-[0.04em] text-[#EADCD0]">
            <span className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={i} className="pl-5.5">
                  {item}
                  <span className="ml-5.5 opacity-50">✦</span>
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
      <WorkCaption name="Nails By Chloe" tag="BEAUTY · BOOKING">
        Brand site with a built-in appointment booker for a home nail studio.{" "}
        <span className="font-semibold text-accent">200+ bookings</span> taken online.
      </WorkCaption>
    </article>
  );
}

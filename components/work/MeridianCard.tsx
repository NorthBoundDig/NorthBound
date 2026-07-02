import Image from "next/image";
import meridianHero from "@/public/work/meridian-hero.png";
import { BrowserChrome } from "./BrowserChrome";
import { WorkCaption } from "./WorkCaption";

export function MeridianCard() {
  return (
    <article>
      <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_24px_50px_-30px_rgba(14,35,52,0.4)]">
        <BrowserChrome
          url="meridianestates.com"
          bg="#ece8e1"
          border="#ddd6cb"
          urlColor="#9a917f"
        />
        <div className="flex h-[300px] flex-col bg-[#f6f2ea] text-[#23303f] sm:h-[340px]">
          <div className="flex items-center justify-between px-5.5 py-3.75">
            <span className="font-serif-accent text-[20px] tracking-[1px]">
              MERIDIAN
            </span>
            <div className="hidden gap-4.5 text-[11px] font-medium text-[#5c6675] sm:flex">
              <span>Listings</span>
              <span>Neighborhoods</span>
              <span>About</span>
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2">
            <div className="flex flex-col justify-center px-5.5 pb-5.5 pt-2.5">
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#a98b52]">
                LUXURY REAL ESTATE
              </span>
              <h4 className="mt-2.5 font-serif-accent text-[26px] font-medium leading-[1.02] tracking-[-0.5px] sm:text-[36px]">
                Live where the light is.
              </h4>
              <p className="mt-3 hidden max-w-[220px] text-xs leading-relaxed text-[#6a7282] sm:block">
                Curated coastal homes, shown the way they deserve to be seen.
              </p>
              <span className="mt-4.5 w-fit rounded-sm bg-[#23303f] px-5 py-2.5 text-[11px] font-semibold text-[#f6f2ea]">
                Browse listings
              </span>
            </div>
            <div className="relative overflow-hidden">
              <Image
                src={meridianHero}
                alt="Featured property"
                fill
                sizes="(min-width: 640px) 300px, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,0.5))]" />
              <div className="absolute bottom-3.75 left-3.75 text-white">
                <div className="text-[9px] tracking-[0.2em] opacity-85">FEATURED</div>
                <div className="font-serif-accent text-lg">The Halden House</div>
                <div className="text-[11px] opacity-90">$2.4M · 4 bd · Cape Anne</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WorkCaption name="Meridian Estates" tag="REAL ESTATE">
        Brand, site &amp; listing CMS for a boutique coastal brokerage.{" "}
        <span className="font-semibold text-accent">+38% qualified leads</span> in the
        first quarter.
      </WorkCaption>
    </article>
  );
}

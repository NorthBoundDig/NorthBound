import { BrowserChrome } from "./BrowserChrome";
import { WorkCaption } from "./WorkCaption";

export function TidewaterCard() {
  return (
    <article>
      <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_24px_50px_-30px_rgba(14,35,52,0.4)]">
        <BrowserChrome
          url="tidewatercoffee.co"
          bg="#efe9df"
          border="#e0d8c9"
          urlColor="#9a917f"
        />
        <div className="flex h-[300px] flex-col bg-[#f3ede1] text-[#23311f] sm:h-[340px]">
          <div className="flex items-center justify-between px-5.5 py-3.75">
            <span className="font-display text-base font-bold text-[#1f3d2f]">
              Tidewater<span className="text-[#b07a3c]">·</span>
            </span>
            <div className="hidden items-center gap-4 text-[11px] font-medium text-[#5c6655] sm:flex">
              <span>Shop</span>
              <span>Subscriptions</span>
              <span>Cafés</span>
              <span className="rounded-[3px] bg-[#1f3d2f] px-3.25 py-1.5 font-semibold text-[#f3ede1]">
                Cart · 0
              </span>
            </div>
          </div>
          <div className="grid flex-1 grid-cols-[1.05fr_0.95fr] items-center">
            <div className="px-5.5">
              <span className="text-[10px] font-bold tracking-[0.24em] text-[#b07a3c]">
                SMALL-BATCH · EST. 2019
              </span>
              <h4 className="mt-2.5 font-display text-[28px] font-bold leading-none tracking-[-1px] text-[#1f3d2f] sm:text-[36px]">
                Roasted by
                <br />
                the sea.
              </h4>
              <p className="mt-3 hidden max-w-[220px] text-xs leading-relaxed text-[#5c6655] sm:block">
                Fresh coastal roasts shipped within a day. New lots every
                Friday.
              </p>
              <span className="mt-4.5 block w-fit rounded-[3px] bg-[#b07a3c] px-5 py-2.5 text-[11px] font-bold text-white">
                Shop the roast
              </span>
            </div>
            <div className="relative h-full overflow-hidden bg-[linear-gradient(180deg,#cdd6dc_0%,#9fb0bb_38%,#3f5566_39%,#243749_78%,#16222f_100%)]">
              <div className="absolute -left-2.5 top-22 h-15 w-30 rounded-t-full bg-[#7a8893] opacity-70" />
              <div className="absolute right-8.5 top-7.5 h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(255,250,240,0.9),rgba(255,250,240,0)_70%)]" />
              <div className="absolute inset-x-0 top-37.5 h-22.5 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.10)_0_1px,transparent_1px_11px)]" />
              <div className="absolute left-1/2 top-6.5 z-[2] flex h-14.5 w-14.5 -translate-x-1/2 items-end justify-center overflow-hidden rounded-full border-[1.5px] border-[#e9ddc8]/85">
                <div className="mb-3.5 h-3.5 w-11.5 rounded-b-[40px] bg-[repeating-linear-gradient(180deg,transparent_0_2px,rgba(233,221,200,0.85)_2px_3px)] [mask:radial-gradient(120%_100%_at_50%_120%,#000_60%,transparent_61%)]" />
              </div>
              <div className="absolute bottom-4.5 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center">
                <div className="mb-2 flex gap-1.75 opacity-55">
                  <div className="h-6.5 w-0.5 rounded-sm bg-[linear-gradient(180deg,transparent,#e9ddc8)]" />
                  <div className="h-8.5 w-0.5 rounded-sm bg-[linear-gradient(180deg,transparent,#e9ddc8)]" />
                  <div className="h-6.5 w-0.5 rounded-sm bg-[linear-gradient(180deg,transparent,#e9ddc8)]" />
                </div>
                <div className="relative h-16.5 w-21 rounded-t-lg rounded-b-[14px] bg-[linear-gradient(170deg,#f1ead9,#ddd0b8)] shadow-[0_16px_26px_-12px_rgba(0,0,0,0.5)]">
                  <div className="absolute -right-3.75 top-3.5 h-7.5 w-6 rounded-full border-[6px] border-[#e3d6bf]" />
                  <div className="absolute inset-x-0 top-2.75 flex flex-col items-center gap-0.75">
                    <div className="flex h-5.5 w-5.5 items-end justify-center overflow-hidden rounded-full border-[1.5px] border-[#2c4156]">
                      <div className="mb-1.25 h-1.5 w-4.25 rounded-b-[20px] bg-[repeating-linear-gradient(180deg,transparent_0_1px,#2c4156_1px_2px)]" />
                    </div>
                    <div className="font-display text-[7px] font-bold tracking-[0.12em] text-[#2c4156]">
                      TIDEWATER
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WorkCaption name="Tidewater Coffee" tag="E-COMMERCE">
        Online store &amp; subscription flow for a coastal roaster.{" "}
        <span className="font-semibold text-accent">+54% online revenue</span> year
        over year.
      </WorkCaption>
    </article>
  );
}

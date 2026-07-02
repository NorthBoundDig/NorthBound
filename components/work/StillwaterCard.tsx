import { BrowserChrome } from "./BrowserChrome";
import { WorkCaption } from "./WorkCaption";

export function StillwaterCard() {
  return (
    <article>
      <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_24px_50px_-30px_rgba(14,35,52,0.4)]">
        <BrowserChrome
          url="stillwaterwellness.com"
          bg="#e9efe9"
          border="#d8e2d8"
          urlColor="#92a092"
        />
        <div className="flex h-[300px] flex-col bg-[#eef3ee] text-[#2c3a30] sm:h-[340px]">
          <div className="flex items-center justify-between px-5.5 py-3.75">
            <span className="font-serif-accent text-[21px] tracking-[1.5px] text-[#3a4a3c]">
              stillwater
            </span>
            <div className="hidden items-center gap-4 text-[11px] font-medium text-[#697a6c] sm:flex">
              <span>Treatments</span>
              <span>Memberships</span>
              <span className="rounded-full border border-[#8a9d8c] px-3.25 py-1.25">
                Book now
              </span>
            </div>
          </div>
          <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden text-center">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#eef3ee,#dbe6dc)]" />
            <div className="absolute -bottom-35 h-80 w-80 rounded-full bg-[radial-gradient(circle,#cdddcf,#acc4af_70%,transparent)] opacity-85" />
            <div className="relative z-[2] px-7">
              <span className="text-[10px] font-semibold tracking-[0.3em] text-[#8a9d8c]">
                SPA · SAUNA · RECOVERY
              </span>
              <h4 className="mt-2 font-serif-accent text-[34px] font-normal leading-[1.02] tracking-[-0.5px] text-[#2c3a30] sm:text-[46px]">
                Find your calm.
              </h4>
              <p className="mx-auto mt-3 hidden max-w-[290px] text-xs leading-relaxed text-[#697a6c] sm:block">
                A modern wellness studio for rest, recovery and a quieter
                mind.
              </p>
              <span className="mt-5 inline-block w-fit rounded-full bg-[#3a4a3c] px-6 py-2.5 text-[11px] font-semibold text-[#eef3ee]">
                Reserve a session
              </span>
            </div>
          </div>
        </div>
      </div>
      <WorkCaption name="Stillwater Wellness" tag="WELLNESS">
        Site &amp; online booking for a recovery studio.{" "}
        <span className="font-semibold text-accent">3× membership inquiries</span> in
        eight weeks.
      </WorkCaption>
    </article>
  );
}

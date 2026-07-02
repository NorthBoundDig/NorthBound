import { Reveal } from "@/components/Reveal";
import { MeridianCard } from "@/components/work/MeridianCard";
import { ChloeCard } from "@/components/work/ChloeCard";
import { TidewaterCard } from "@/components/work/TidewaterCard";
import { StillwaterCard } from "@/components/work/StillwaterCard";

export function SelectedWork() {
  return (
    <section id="work" className="container-max py-16 md:py-20">
      <Reveal>
        <div className="mb-9">
          <div className="mb-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">
            Selected work
          </div>
          <h2 className="text-display-lg font-display font-bold text-navy">
            Built for real businesses.
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-x-6.5 gap-y-7.5 md:grid-cols-2">
        <Reveal delay={0}>
          <MeridianCard />
        </Reveal>
        <Reveal delay={0.08}>
          <ChloeCard />
        </Reveal>
        <Reveal delay={0.16}>
          <TidewaterCard />
        </Reveal>
        <Reveal delay={0.24}>
          <StillwaterCard />
        </Reveal>
      </div>
    </section>
  );
}

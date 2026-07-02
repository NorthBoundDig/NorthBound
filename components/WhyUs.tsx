import { whyItems } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function WhyUs() {
  return (
    <section className="container-max py-24 md:py-30">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-15">
        <Reveal>
          <div>
            <div className="mb-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">
              Why Northbound
            </div>
            <h2 className="text-display-lg font-display font-bold text-navy [text-wrap:balance]">
              Time efficient.{" "}
              <span className="font-serif-accent font-normal italic">Any</span>{" "}
              industry.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[#3c5666]">
              You&rsquo;re busy running your business — you shouldn&rsquo;t
              lose weeks wrestling with a website. We move fast, and because
              we&rsquo;re not tied to one niche, whatever you do, we can help.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-3.5">
          {whyItems.map((item, i) => (
            <Reveal key={item.title} delay={Math.min(i * 0.08, 0.24)}>
              <div className="flex gap-4 rounded-[14px] border border-navy/8 bg-cream-card px-6 py-5.5">
                <span className="text-xl font-bold text-accent">→</span>
                <div>
                  <strong className="font-display text-[17px] text-navy">
                    {item.title}
                  </strong>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#3c5666]">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

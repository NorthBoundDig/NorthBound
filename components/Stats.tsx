import { statsBand } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Stats() {
  return (
    <section className="container-max mt-10.5">
      <Reveal>
        <div className="grid grid-cols-2 gap-8 rounded-[22px] bg-navy px-8 py-11.5 text-cream sm:grid-cols-4 md:px-12">
          {statsBand.map((stat) => (
            <div key={stat.label}>
              <div
                className={`text-numeral font-display font-bold ${
                  stat.accent ? "text-accent" : "text-white"
                }`}
              >
                {stat.value}
              </div>
              <div className="mt-1.5 text-[15px] text-[#a9bcc8]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

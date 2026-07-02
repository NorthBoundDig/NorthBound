import { services } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Services() {
  return (
    <section id="services" className="container-max py-24 md:py-30">
      <Reveal>
        <div className="mb-10.5 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">
              What we offer
            </div>
            <h2 className="text-display-lg max-w-lg font-display font-bold text-navy [text-wrap:balance]">
              Three ways to get a site that{" "}
              <span className="font-serif-accent font-normal italic">
                actually
              </span>{" "}
              works.
            </h2>
          </div>
          <p className="max-w-80 text-base leading-relaxed text-[#3c5666]">
            Whether you want to learn, launch fast, or hand it all over —
            there&rsquo;s a path for you.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-5.5 md:grid-cols-3">
        {services.map((service, i) => {
          const dark = service.variant === "dark";
          return (
            <Reveal key={service.id} delay={Math.min(i * 0.08, 0.24)}>
              <div
                className={`h-full rounded-[18px] p-7.5 transition-transform hover:-translate-y-1 ${
                  dark
                    ? "bg-navy text-cream"
                    : "border border-navy/8 bg-cream-card"
                }`}
              >
                <div
                  className={`mb-5.5 flex h-11.5 w-11.5 items-center justify-center rounded-xl text-xl ${
                    dark ? "bg-accent text-white" : "bg-navy/6 text-navy"
                  }`}
                >
                  {service.icon}
                </div>
                <h3
                  className={`mb-2.5 font-display text-xl font-bold ${
                    dark ? "text-white" : "text-navy"
                  }`}
                >
                  {service.name}
                </h3>
                <p
                  className={`text-[15.5px] leading-relaxed ${
                    dark ? "text-[#bccdd8]" : "text-[#3c5666]"
                  }`}
                >
                  {service.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Services } from "@/components/Services";
import { SelectedWork } from "@/components/SelectedWork";
import { Process } from "@/components/Process";
import { WhyUs } from "@/components/WhyUs";
import { CTABand } from "@/components/CTABand";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Services />
        <SelectedWork />
        <Process />
        <WhyUs />
        <CTABand />
      </main>
      <Footer />
    </>
  );
}

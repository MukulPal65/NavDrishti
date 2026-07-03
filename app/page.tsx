import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ComparisonSlider } from "@/components/sections/ComparisonSlider";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { PipelineSection } from "@/components/sections/PipelineSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { UseCasesSection } from "@/components/sections/UseCasesSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden bg-midnight-950">
        <HeroSection />
        <AboutSection />
        <PipelineSection />
        <FeaturesSection />
        <TechStackSection />
        <UseCasesSection />
        <ComparisonSlider />
        <MetricsSection />
      </main>
      <Footer />
    </>
  );
}


import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/sections/HeroSection";
import { TrustedBySection } from "@/sections/TrustedBySection";
import { FeaturesSection } from "@/sections/FeaturesSection";
import { DemoSection } from "@/sections/DemoSection";
import { CaseStudyPreview } from "@/sections/CaseStudyPreview";
import { CTASection } from "@/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustedBySection />
        <FeaturesSection />
        <DemoSection />
        <CaseStudyPreview />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

import { Preloader } from "@/components/layout/Preloader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TempleExperience } from "@/components/temple/TempleExperience";
import { DeepSpaceBackground } from "@/components/layout/DeepSpaceBackground";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { AiPillarsFlashcardsSection } from "@/components/sections/AiPillarsFlashcardsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-xl focus:bg-[#e2b85a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#1d140a]"
      >
        Skip to main content
      </a>

      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main id="main-content" className="relative flex-1 overflow-x-clip">
        <TempleExperience />

        {/* Deep-space starry atmosphere starts strictly after the landing experience */}
        <div className="relative bg-[#050711]">
          <DeepSpaceBackground />

          <div className="relative z-10">
            <AiPillarsFlashcardsSection />
            <SectionDivider />
            <ProjectsSection />
            <SectionDivider />
            <AboutSection />
            <SectionDivider />
            <TechStackSection />
            <SectionDivider />
            <AchievementsSection />
            <SectionDivider />
            <CertificationsSection />
            <SectionDivider />
            <JourneySection />
            <SectionDivider />
            <ContactSection />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

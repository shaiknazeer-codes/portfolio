import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";
import { GitHubSection } from "@/components/sections/GitHubSection";

const AboutSection = dynamic(() =>
  import("@/components/sections/AboutSection").then((m) => m.AboutSection)
);
const JourneySection = dynamic(() =>
  import("@/components/sections/JourneySection").then((m) => m.JourneySection)
);
const FlagshipProjectsSection = dynamic(() =>
  import("@/components/sections/FlagshipProjectsSection").then(
    (m) => m.FlagshipProjectsSection
  )
);
const MoreProjectsSection = dynamic(() =>
  import("@/components/sections/MoreProjectsSection").then(
    (m) => m.MoreProjectsSection
  )
);
const SkillsSection = dynamic(() =>
  import("@/components/sections/SkillsSection").then((m) => m.SkillsSection)
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);
const FooterSection = dynamic(() =>
  import("@/components/sections/FooterSection").then((m) => m.FooterSection)
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <JourneySection />
      <FlagshipProjectsSection />
      <MoreProjectsSection />
      <SkillsSection />
      <GitHubSection />
      <ContactSection />
      <FooterSection />
    </>
  );
}

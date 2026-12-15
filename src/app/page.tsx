import {
  AboutSection,
  ContactSection,
  HeroSection,
  PortfolioSection,
  SkillsSection,
} from "@/src/components/sections";

/**
 * Home page (Server Component).
 *
 * Single-page portfolio composition. Section order is intentional:
 * Home -> About -> Portfolio -> Skills -> Contact
 *
 * All sections are Server Components except the interactive portfolio gallery,
 * which is isolated as a client island inside PortfolioSection.
 */
export default function HomePage() {
  return (
    <main id="main-content" className="flex-1" tabIndex={-1}>
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}

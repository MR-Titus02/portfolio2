import AboutSection from "./components/homepage/about";
import AiAutomationSection from "./components/homepage/ai-automation";
import ContactSection from "./components/homepage/contact";
import CybersecuritySection from "./components/homepage/cybersecurity";
import Education from "./components/homepage/education";
import Experience from "./components/homepage/experience";
import HeroSection from "./components/homepage/hero-section";
import InfrastructureSection from "./components/homepage/infrastructure";
import LeadershipSection from "./components/homepage/leadership";
import Projects from "./components/homepage/projects";
import Skills from "./components/homepage/skills";
import Reveal from "./components/ui/reveal";

export default function Home() {
  return (
    <div suppressHydrationWarning>
      <HeroSection />
      <Reveal>
        <AboutSection />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <AiAutomationSection />
      </Reveal>
      <Reveal>
        <InfrastructureSection />
      </Reveal>
      <Reveal>
        <CybersecuritySection />
      </Reveal>
      <Reveal>
        <Education />
      </Reveal>
      <Reveal>
        <LeadershipSection />
      </Reveal>
      <Reveal>
        <ContactSection />
      </Reveal>
    </div>
  );
}

import React from 'react';
import GlowCursor from './components/GlowCursor';
import BubbleMenu from './components/BubbleMenu';

import HeroSection from './components/HeroSection';
import SelectedWork from './components/sections/SelectedWork';
import LogoStripSection from './components/sections/LogoStripSection';
import ExperienceSection from './components/sections/ExperienceSection';
import WhatIDoSection from './components/sections/WhatIDoSection';
import CurrentlyExploringSection from './components/sections/CurrentlyExploringSection';
import MetricsSection from './components/sections/MetricsSection';
import TechSkillsSection from './components/sections/TechSkillsSection';
import AboutSection from './components/sections/AboutSection';
import ContactSection from './components/sections/ContactSection';
import FooterSection from './components/sections/FooterSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream text-ink font-sans selection:bg-honey/30 selection:text-ink">
      {/* Site-wide Ambient Glow Cursor */}
      <GlowCursor />

      {/* Floating Animated Bubble Navigation */}
      <BubbleMenu />

      {/* Site Sections in Structured Order */}
      <main>
        {/* 1. Hero Section with Load Sequence */}
        <HeroSection />

        {/* 2. Selected Work Case Studies */}
        <SelectedWork />

        {/* 3. Organization Logo Strip Marquee */}
        <LogoStripSection />

        {/* 4. Current & Previous Experience Timeline */}
        <ExperienceSection />

        {/* 5. What I Do Capability Cards */}
        <WhatIDoSection />

        {/* 6. Currently Exploring Focus Areas */}
        <CurrentlyExploringSection />

        {/* 7. Impact & Event Metrics */}
        <MetricsSection />

        {/* 8. Technical Stack & AI Skills */}
        <TechSkillsSection />

        {/* 9. About Rahyan & Academic Background */}
        <AboutSection />

        {/* 10. Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <FooterSection />
    </div>
  );
}

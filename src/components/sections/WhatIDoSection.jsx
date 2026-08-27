import React from 'react';
import { Code, Compass, Zap, TrendingUp, ArrowUpRight } from 'lucide-react';
import GlareCard from '../GlareCard';

export default function WhatIDoSection() {
  const capabilities = [
    {
      code: 'BUILD',
      icon: Code,
      title: 'Digital & Hardware Products',
      description: 'Creating functional websites, interactive AI prototypes, modern front-end experiences, and NFC digital connection products.',
      items: [
        'Responsive Web Applications (React, Vite, JavaScript)',
        'AI Prototypes & LLM Interface Integration',
        'NFC Connection Products (Cards, Keychains, Review Standees)',
        'Vibe Coding & Rapid MVP Prototyping'
      ],
      color: 'border-honey/40'
    },
    {
      code: 'EXPLORE',
      icon: Compass,
      title: 'AI & Emerging Tech',
      description: 'Deep diving into artificial intelligence, agentic workflows, prompt architecture, and practical applications of generative AI.',
      items: [
        'Agentic AI Systems & Multi-Agent Workflows',
        'Generative AI & Advanced Prompt Engineering',
        'AI Developer Tooling (Cursor, Antigravity, LLM APIs)',
        'Creating simplified tech content (alidecodes)'
      ],
      color: 'border-clay/40'
    },
    {
      code: 'EXECUTE',
      icon: Zap,
      title: 'Operations & Event Leadership',
      description: 'Managing complex ground operations, large-scale events, cross-functional teams, and end-to-end business execution.',
      items: [
        'Large-Scale Event Operations (4-acre, 75k+ venue setups)',
        'Brand Onboarding, Stall Allocations & Vendor Logistics',
        'Sponsorship Acquisition & Government Relations',
        'Team Management & Operational Standard Enforcement'
      ],
      color: 'border-honey/40'
    },
    {
      code: 'GROW',
      icon: TrendingUp,
      title: 'Marketing & Brand Growth',
      description: 'Formulating growth strategies, customer acquisition funnels, B2B sales outreach, and campaign marketing execution.',
      items: [
        'Direct-to-Consumer (D2C) Growth Strategy & Funnels',
        'Outreach & Partnership Acquisition',
        'Brand Positioning & Promotional Campaign Planning',
        'B2B & Campus Ecosystem Community Growth'
      ],
      color: 'border-clay/40'
    }
  ];

  return (
    <section id="what-i-do" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-ink/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-code text-clay uppercase tracking-widest mb-3">
            <Zap className="w-4 h-4 text-honey" />
            <span>03 / Capabilities</span>
          </div>
          <h2 className="font-serif-display font-bold text-4xl md:text-5xl lg:text-6xl text-ink">
            What I Do & How I Build
          </h2>
        </div>
        <p className="text-warmgrey text-sm md:text-base max-w-md mt-4 md:mt-0">
          Bridging technology, operations, growth, and execution to deliver real value.
        </p>
      </div>

      {/* Grid of 4 Capability Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {capabilities.map((cap) => {
          const Icon = cap.icon;
          return (
            <GlareCard
              key={cap.code}
              className={`bg-surface rounded-3xl border border-ink/10 p-8 flex flex-col justify-between hover:border-honey/60 hover:shadow-card-hover transition-all duration-300`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-cream border border-ink/10 flex items-center justify-center text-ink group-hover:bg-honey transition-colors">
                    <Icon className="w-6 h-6 text-clay" />
                  </div>
                  <span className="font-mono-code font-bold text-xl md:text-2xl text-clay tracking-wider">
                    {cap.code}
                  </span>
                </div>

                <h3 className="font-serif-display font-bold text-2xl md:text-3xl text-ink mb-3">
                  {cap.title}
                </h3>
                <p className="text-warmgrey text-xs md:text-sm leading-relaxed mb-6">
                  {cap.description}
                </p>

                <div className="space-y-2.5 pt-4 border-t border-ink/5">
                  {cap.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs md:text-sm text-ink/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-honey shrink-0"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlareCard>
          );
        })}
      </div>
    </section>
  );
}

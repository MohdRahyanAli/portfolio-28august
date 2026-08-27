import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function CurrentlyExploringSection() {
  const topics = [
    {
      num: '01',
      title: 'Artificial Intelligence',
      desc: 'Large language models, multimodal AI systems, and practical integrations for real-world business automation.'
    },
    {
      num: '02',
      title: 'AI Agents',
      desc: 'Autonomous agent loops, tool calling, tool-use pipelines, and multi-agent coordination frameworks.'
    },
    {
      num: '03',
      title: 'Agentic AI',
      desc: 'Architecting goal-oriented agent systems that plan, reflect, self-correct, and execute complex workflows.'
    },
    {
      num: '04',
      title: 'Vibe Coding',
      desc: 'AI-assisted rapid software engineering using Cursor, Antigravity, prompt-driven iteration, and human-in-the-loop dev.'
    },
    {
      num: '05',
      title: 'Product Development',
      desc: 'From zero to one product design, user experience optimization, physical-to-digital hardware (NFC), and feature MVP launches.'
    },
    {
      num: '06',
      title: 'Startups & Business',
      desc: 'Foundational unit economics, go-to-market strategies, operational scaling, and building sustainable revenue streams.'
    }
  ];

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="bg-surface/80 rounded-3xl border border-ink/10 p-8 md:p-12 shadow-soft">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-ink/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono-code text-clay uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4 text-honey" />
              <span>04 / Focus Areas</span>
            </div>
            <h2 className="font-serif-display font-bold text-3xl md:text-5xl text-ink">
              Currently Exploring & Mastering
            </h2>
          </div>
          <p className="text-warmgrey text-xs md:text-sm max-w-sm mt-3 md:mt-0 font-mono-code">
            Curiosity-driven learning focused on high-leverage emerging technologies.
          </p>
        </div>

        {/* Numbered List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((t) => (
            <div
              key={t.num}
              className="group bg-cream/70 hover:bg-honey/10 p-6 rounded-2xl border border-ink/5 hover:border-honey/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-code font-bold text-2xl text-clay group-hover:text-honey transition-colors">
                    {t.num}
                  </span>
                  <ArrowRight className="w-4 h-4 text-warmgrey group-hover:text-ink group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-serif-display font-bold text-xl text-ink mb-2">
                  {t.title}
                </h3>
                <p className="text-xs text-warmgrey font-light leading-relaxed">
                  {t.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

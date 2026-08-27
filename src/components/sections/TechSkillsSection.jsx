import React from 'react';
import { Terminal, Code2, Wrench, Bot } from 'lucide-react';
import GlareCard from '../GlareCard';

export default function TechSkillsSection() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Terminal,
      skills: [
        { name: 'C', level: 'Foundational' },
        { name: 'Python', level: 'Basics & Scripting' },
        { name: 'JavaScript (ES6+)', level: 'Core Logic & DOM' }
      ],
      accent: 'border-honey/40'
    },
    {
      title: 'Web & Front-End',
      icon: Code2,
      skills: [
        { name: 'HTML5', level: 'Semantic Markup' },
        { name: 'CSS3 & Tailwind', level: 'Modern Layouts' },
        { name: 'Front-End Basics', level: 'Component Logic' }
      ],
      accent: 'border-clay/40'
    },
    {
      title: 'Developer Tools & Platforms',
      icon: Wrench,
      skills: [
        { name: 'GitHub', level: 'Version Control' },
        { name: 'VS Code', level: 'IDE Workspace' },
        { name: 'Cursor', level: 'AI Pair Programming' },
        { name: 'Antigravity', level: 'Agentic Workflows' },
        { name: 'Lovable', level: 'Rapid Prototyping' },
        { name: 'Vercel', level: 'Deployment & Hosting' }
      ],
      accent: 'border-honey/40'
    },
    {
      title: 'Artificial Intelligence & Vibe Coding',
      icon: Bot,
      skills: [
        { name: 'Generative AI', level: 'LLM Prompting' },
        { name: 'Prompt Engineering', level: 'Structured Output' },
        { name: 'AI Agents', level: 'Tool Use & Flow' },
        { name: 'Agentic AI', level: 'Multi-Step Execution' },
        { name: 'Vibe Coding', level: 'Iterative Creation' },
        { name: 'AI-Assisted Dev', level: 'High Velocity' }
      ],
      accent: 'border-clay/40'
    }
  ];

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-ink/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-code text-clay uppercase tracking-widest mb-3">
            <Terminal className="w-4 h-4 text-honey" />
            <span>06 / Technical Stack</span>
          </div>
          <h2 className="font-serif-display font-bold text-4xl md:text-5xl lg:text-6xl text-ink">
            Tools, Languages & AI Stack
          </h2>
        </div>
        <p className="text-warmgrey text-sm md:text-base max-w-md mt-4 md:mt-0">
          Clean, capability-focused tag layout highlighting tools and AI workflows used daily.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <GlareCard
              key={cat.title}
              className={`bg-surface rounded-3xl border border-ink/10 p-8 flex flex-col justify-between hover:border-honey/60 hover:shadow-card-hover transition-all duration-300`}
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-cream border border-ink/10 flex items-center justify-center text-clay">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-display font-bold text-xl md:text-2xl text-ink">
                    {cat.title}
                  </h3>
                </div>

                {/* Skill Tags Grid */}
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((s) => (
                    <div
                      key={s.name}
                      className="group/tag flex items-center gap-2 bg-cream/80 hover:bg-honey/20 border border-ink/10 hover:border-honey/50 px-3.5 py-2 rounded-xl transition-all duration-200"
                    >
                      <span className="font-mono-code font-bold text-xs md:text-sm text-ink group-hover/tag:text-clay">
                        {s.name}
                      </span>
                      <span className="text-[10px] font-mono-code text-warmgrey bg-surface px-2 py-0.5 rounded-md border border-ink/5">
                        {s.level}
                      </span>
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

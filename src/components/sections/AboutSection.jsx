import React from 'react';
import { User, GraduationCap, Sparkles, BookOpen, Lightbulb, MapPin } from 'lucide-react';
import GlareCard from '../GlareCard';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-ink/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-code text-clay uppercase tracking-widest mb-3">
            <User className="w-4 h-4 text-honey" />
            <span>07 / About Rahyan</span>
          </div>
          <h2 className="font-serif-display font-bold text-4xl md:text-5xl lg:text-6xl text-ink">
            Background & Philosophy
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono-code text-warmgrey mt-4 md:mt-0">
          <MapPin className="w-4 h-4 text-honey" />
          <span>Hyderabad, Telangana, India • Age 19</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Main Bio Text (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h3 className="font-serif-display font-bold text-2xl md:text-3xl text-ink leading-snug">
              "I'm a Computer Science Engineering student who enjoys building things at the intersection of technology, business and people."
            </h3>
            <p className="text-base text-warmgrey font-light leading-relaxed">
              I don't believe in keeping learning restricted to textbooks. As a 19-year-old student entrepreneur and operations practitioner based in Hyderabad, I combine engineering fundamentals with hands-on business execution, event management, brand strategy, and product launches.
            </p>
            <p className="text-base text-warmgrey font-light leading-relaxed">
              My current focus revolves around exploring artificial intelligence, agentic systems, vibe coding, and building physical-to-digital hardware products like Tap-It.in, while running high-stakes event operations for the Grand Food Fest in Hyderabad.
            </p>
          </div>

          {/* alidecodes Content Creator Mention Box */}
          <div className="p-6 rounded-3xl bg-honey/15 border border-honey/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono-code font-bold text-clay uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-honey" />
                <span>Content Identity • alidecodes</span>
              </div>
              <span className="text-[11px] font-mono-code text-clay">Simplifying Tech</span>
            </div>
            <p className="text-xs md:text-sm text-ink font-medium leading-relaxed">
              Under the initiative <strong className="text-clay">"alidecodes"</strong>, I break down complex artificial intelligence concepts, agentic AI workflows, developer tools, and startup lessons into clear, accessible insights for students and young builders.
            </p>
          </div>

          {/* Core Passions Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
            {[
              'Artificial Intelligence',
              'Product Prototyping',
              'Startup Execution',
              'Growth Strategy',
              'Event Operations',
              'Vibe Coding'
            ].map((passion) => (
              <div key={passion} className="p-3.5 rounded-2xl bg-surface border border-ink/5 text-center">
                <span className="font-mono-code text-xs font-bold text-ink">{passion}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Education & Academic Credentials (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <GlareCard className="bg-surface rounded-3xl border border-ink/10 p-8 space-y-6 hover:border-honey/60 shadow-soft">
            <div className="flex items-center gap-3 pb-4 border-b border-ink/10">
              <div className="w-10 h-10 rounded-xl bg-cream border border-ink/10 flex items-center justify-center text-clay">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif-display font-bold text-xl text-ink">Education & Academics</h4>
                <p className="text-xs font-mono-code text-warmgrey">Formal CS Foundation</p>
              </div>
            </div>

            {/* B.Tech Entry */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-code font-bold text-clay">2025 – 2029</span>
                <span className="text-[11px] font-mono-code bg-honey/20 text-clay px-2.5 py-0.5 rounded-full font-bold">IN PROGRESS</span>
              </div>
              <h5 className="font-serif-display font-bold text-lg text-ink">
                B.Tech in Computer Science Engineering (CSE)
              </h5>
              <p className="text-xs text-warmgrey font-light">
                Nawab Shah Alam Khan College of Engineering & Technology, Hyderabad
              </p>
            </div>

            <div className="my-4 border-t border-ink/5"></div>

            {/* Intermediate Entry */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-code font-bold text-warmgrey">Intermediate (MPC)</span>
                <span className="text-xs font-mono-code text-clay font-bold">91% SCORE</span>
              </div>
              <h5 className="font-medium text-sm text-ink">
                Sri Srinivasa Junior College, Telangana State Board
              </h5>
              <div className="flex items-center justify-between text-xs text-warmgrey">
                <span>SSC Score: <strong>85%</strong></span>
                <span>EAMCET Rank: <strong className="text-clay">66,654</strong></span>
              </div>
            </div>
          </GlareCard>
        </div>

      </div>
    </section>
  );
}

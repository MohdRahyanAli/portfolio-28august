import React from 'react';
import { BarChart3, Info } from 'lucide-react';

export default function MetricsSection() {
  const metrics = [
    {
      value: '75,000+',
      label: 'Expected Audience',
      context: 'Grand Food Fest (GFF) attendance across 3 days at Gachibowli Stadium.'
    },
    {
      value: '4 Acres',
      label: 'Festival Venue',
      context: 'Gachibowli Stadium ground space managed for stalls, stage & crowd flow.'
    },
    {
      value: '3 Days',
      label: 'Festival Duration',
      context: 'Grand Food Fest mega event (9–11 Oct, 3 PM–1 AM operational hours).'
    },
    {
      value: '290+',
      label: 'Incubated Startups',
      context: 'EdVenture Park ecosystem startups where Rahyan serves as Campus Lead.'
    },
    {
      value: '600+',
      label: 'Student Founders',
      context: 'Student entrepreneurs active in EdVenture Park founder cohorts.'
    },
    {
      value: '80+',
      label: 'Colleges Onboarded',
      context: 'Colleges across Telangana connected to EdVenture Park campus network.'
    }
  ];

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="bg-ink text-cream rounded-3xl p-8 md:p-14 shadow-2xl relative overflow-hidden">
        
        {/* Background Decorative Glow */}
        <div className="pointer-events-none absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-honey/15 blur-3xl"></div>
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-cream/10 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono-code text-honey uppercase tracking-widest mb-2">
              <BarChart3 className="w-4 h-4 text-honey" />
              <span>05 / Ecosystem Numbers</span>
            </div>
            <h2 className="font-serif-display font-bold text-3xl md:text-5xl text-cream">
              Impact & Event Metrics
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-code text-cream/60 mt-3 md:mt-0 bg-cream/5 px-3 py-1.5 rounded-full border border-cream/10">
            <Info className="w-3.5 h-3.5 text-honey" />
            <span>Scale contextualized from event & ecosystem leadership roles</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-cream/5 border border-cream/10 hover:border-honey/40 transition-colors"
            >
              <div className="font-serif-display font-bold text-4xl lg:text-5xl text-honey mb-2">
                {m.value}
              </div>
              <div className="font-mono-code font-semibold text-sm text-cream mb-2 uppercase tracking-wide">
                {m.label}
              </div>
              <div className="text-xs text-cream/70 font-light leading-relaxed">
                {m.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Award, Flame, Rocket } from 'lucide-react';
import GlareCard from '../GlareCard';

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState('ALL');

  const currentExperience = [
    {
      id: 'gff',
      role: 'Operations / Marketing / Business Development',
      organization: 'Grand Food Fest (GFF)',
      period: 'Active • 2026',
      location: 'Hyderabad, India',
      badge: 'CURRENT ROLE',
      tagline: '75,000+ Audience Mega Event organized by Hanfim Foods LLP with Telangana Govt',
      details: [
        'Managing ground operations, stall allocations, and logistics for a 4-acre stadium setup',
        'Leading brand onboarding outreach (Pista House, Bhai Ki Chai, Cream Stone, KFC)',
        'Directing sponsorship acquisition and strategic government relations',
        'Coordinating vendor execution, security planning, and crowd flow for 3PM-1AM show days'
      ],
      tags: ['Operations', 'Brand Onboarding', 'Govt Partnership', 'Sponsorship']
    },
    {
      id: 'tapit',
      role: 'Founder & Product Lead',
      organization: 'Tap-It.in',
      period: 'Active • 2026',
      location: 'Hyderabad, India',
      badge: 'CURRENT VENTURE',
      tagline: 'NFC-powered physical to digital connection hardware & profile platform',
      details: [
        'Founded NFC digital business card and Google Review standee hardware startup',
        'Designed product line: custom metal/PVC cards, epoxy keychains, counter review plates',
        'Built landing web architecture and direct-to-consumer B2B sales funnels',
        'Turned everyday touchpoints into digital connections with one tap'
      ],
      tags: ['Startup', 'NFC Hardware', 'Product Strategy', 'E-Commerce']
    },
    {
      id: 'edventure',
      role: 'Campus Lead',
      organization: 'EdVenture Park',
      period: 'Active • 2025 - Present',
      location: 'Hyderabad, India',
      badge: 'CURRENT LEADERSHIP',
      tagline: 'Incubator ecosystem with 290+ startups & 600+ student entrepreneurs across 80+ colleges',
      details: [
        'Leading campus startup initiatives, founder outreach, and ecosystem building',
        'Key organizer for Founders Fest 3.0 & Knowledge Fair student founder showcases',
        'Managed Founder Cohort candidate evaluations and incubation workshop coordination',
        'Spearheaded Ministry of Cheese campus canteen space renovation project'
      ],
      tags: ['Campus Lead', 'Ecosystem', 'Startups', 'Community']
    },
    {
      id: 'wynter',
      role: 'Growth Strategist',
      organization: 'Wynter Beauty',
      period: 'March 2026 - Present',
      location: 'Hyderabad, India',
      badge: 'CURRENT STRATEGY',
      tagline: 'Direct-to-Consumer beauty brand growth strategy & customer acquisition',
      details: [
        'Formulating data-driven growth strategies and customer acquisition funnels',
        'Planning social campaign positioning and promotional calendar rollouts',
        'Analyzing performance metrics to optimize ROI across digital marketing touchpoints'
      ],
      tags: ['Growth Strategy', 'Brand Growth', 'Acquisition', 'D2C']
    }
  ];

  const previousExperience = [
    {
      id: 'moc',
      role: 'Operations Head / Executive',
      organization: 'Ministry of Cheese',
      period: 'October 2025 - Present',
      location: 'Hyderabad, India',
      badge: 'PREVIOUS ROLE',
      tagline: 'Food retail branch operations, inventory, and customer experience leadership',
      details: [
        'Managed daily branch operations, staff rotas, inventory logistics, and supplier coordination',
        'Enforced strict quality assurance and customer experience benchmarks',
        'Executed campus canteen space renovation project in partnership with EdVenture Park'
      ],
      tags: ['Branch Operations', 'Vendor Logistics', 'Customer Experience']
    },
    {
      id: 'tot',
      role: 'Event & Marketing Intern',
      organization: 'Triumphs of Talent',
      period: '2025',
      location: 'Hyderabad, India',
      badge: 'PREVIOUS INTERNSHIP',
      tagline: 'Talent showcase events, SIGNAL series & Women of Impact Awards Season 3',
      details: [
        'Coordinated marketing and delegate outreach for Women of Impact Awards Season 3',
        'Assisted in venue execution, VIP hospitality, and speaker management for SIGNAL events'
      ],
      tags: ['Event Marketing', 'Outreach', 'VIP Hospitality']
    },
    {
      id: 'cfi',
      role: 'Campus Developer Advocate',
      organization: 'Code for India',
      period: '2025',
      location: 'Hyderabad, India',
      badge: 'COMMUNITY ADVOCACY',
      tagline: 'Fostering developer communities and technical awareness among CSE peers',
      details: [
        'Organized coding awareness drives and developer workshops for students',
        'Promoted open-source contribution and modern web development learning paths'
      ],
      tags: ['DevRel', 'Developer Community', 'Tech Awareness']
    },
    {
      id: 'techshala',
      role: 'Head of Operations',
      organization: 'TechShala',
      period: '2024 - 2025',
      location: 'Hyderabad, India',
      badge: 'COMMUNITY LEADERSHIP',
      tagline: 'Tech education ecosystem & operations management',
      details: [
        'Directed operational logistics for student tech education cohorts',
        'Managed volunteer teams, speaker schedules, and event execution'
      ],
      tags: ['Operations Head', 'Tech Education', 'Team Management']
    }
  ];

  const smallerInitiatives = [
    {
      name: 'WebuildEvents',
      type: 'Events Initiative',
      desc: 'Independent event management and execution collective for tech & youth fests.'
    },
    {
      name: 'familycart.in',
      type: 'E-Commerce Initiative (Est. 2018)',
      desc: 'Early entrepreneurial e-commerce experiment initiated in 2018.'
    }
  ];

  return (
    <section id="experience" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-ink/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-code text-clay uppercase tracking-widest mb-3">
            <Briefcase className="w-4 h-4 text-honey" />
            <span>02 / Track Record</span>
          </div>
          <h2 className="font-serif-display font-bold text-4xl md:text-5xl lg:text-6xl text-ink">
            Experience & Execution Timeline
          </h2>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 mt-6 md:mt-0 bg-surface p-1.5 rounded-full border border-ink/10">
          {['ALL', 'CURRENT', 'PREVIOUS'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs font-mono-code font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-ink text-cream shadow-sm'
                  : 'text-warmgrey hover:text-ink'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Layout */}
      <div className="space-y-16">
        
        {/* CURRENT EXPERIENCES */}
        {(activeTab === 'ALL' || activeTab === 'CURRENT') && (
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-honey opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-honey"></span>
              </span>
              <h3 className="font-mono-code text-sm uppercase tracking-widest text-clay font-bold">
                Current Active Roles & Ventures
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentExperience.map((item) => (
                <GlareCard
                  key={item.id}
                  className="bg-surface border border-ink/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-honey/60 hover:shadow-card-hover transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono-code bg-honey/20 text-clay px-3 py-1 rounded-full font-bold">
                        {item.badge}
                      </span>
                      <div className="flex items-center gap-1 text-xs font-mono-code text-warmgrey">
                        <Calendar className="w-3.5 h-3.5 text-honey" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-serif-display font-bold text-2xl text-ink">
                        {item.organization}
                      </h4>
                      <p className="text-clay font-medium text-sm mt-0.5">
                        {item.role}
                      </p>
                    </div>

                    <p className="text-xs md:text-sm text-warmgrey font-light leading-relaxed">
                      {item.tagline}
                    </p>

                    <ul className="space-y-2 pt-2">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-ink/80">
                          <ChevronRight className="w-3.5 h-3.5 text-honey shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-ink/5 flex flex-wrap gap-1.5">
                    {item.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono-code bg-cream text-warmgrey px-2.5 py-1 rounded-md border border-ink/5">
                        {t}
                      </span>
                    ))}
                  </div>
                </GlareCard>
              ))}
            </div>
          </div>
        )}

        {/* PREVIOUS EXPERIENCES */}
        {(activeTab === 'ALL' || activeTab === 'PREVIOUS') && (
          <div className="space-y-8 pt-6">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-warmgrey"></span>
              <h3 className="font-mono-code text-sm uppercase tracking-widest text-warmgrey font-bold">
                Previous Roles & Internships
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {previousExperience.map((item) => (
                <GlareCard
                  key={item.id}
                  className="bg-surface/70 border border-ink/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:bg-surface hover:border-ink/20 transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono-code bg-cream text-warmgrey px-3 py-1 rounded-full border border-ink/5">
                        {item.badge}
                      </span>
                      <div className="flex items-center gap-1 text-xs font-mono-code text-warmgrey">
                        <Calendar className="w-3.5 h-3.5 text-clay" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-serif-display font-bold text-xl md:text-2xl text-ink">
                        {item.organization}
                      </h4>
                      <p className="text-clay font-medium text-sm mt-0.5">
                        {item.role}
                      </p>
                    </div>

                    <p className="text-xs md:text-sm text-warmgrey font-light leading-relaxed">
                      {item.tagline}
                    </p>

                    <ul className="space-y-2 pt-2">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-warmgrey">
                          <CheckCircle2 className="w-3.5 h-3.5 text-clay shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-ink/5 flex flex-wrap gap-1.5">
                    {item.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono-code bg-cream text-warmgrey px-2.5 py-1 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                </GlareCard>
              ))}
            </div>
          </div>
        )}

        {/* Smaller Project Mentions Banner */}
        <div className="p-6 md:p-8 rounded-3xl bg-honey/10 border border-honey/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono-code text-clay font-bold uppercase tracking-wider mb-1">
              <Rocket className="w-4 h-4 text-honey" />
              <span>Additional Entrepreneurial Initiatives</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
              {smallerInitiatives.map((init) => (
                <div key={init.name} className="bg-surface/90 p-4 rounded-2xl border border-ink/5">
                  <div className="font-bold text-sm text-ink">{init.name}</div>
                  <div className="text-[11px] font-mono-code text-clay mb-1">{init.type}</div>
                  <div className="text-xs text-warmgrey">{init.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

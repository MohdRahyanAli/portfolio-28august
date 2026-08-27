import React from 'react';
import { ExternalLink, Layers, ArrowUpRight, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';
import GlareCard from '../GlareCard';

export default function SelectedWork() {
  const projects = [
    {
      index: '01',
      title: 'Grand Food Fest (GFF)',
      subtitle: 'Telangana\'s Mega Food & Entertainment Festival',
      link: 'https://grandfoodfest.com',
      instagram: 'https://instagram.com/grandfoodfest.india',
      role: 'Operations / Brand Onboarding / Marketing / Business Development',
      badge: 'OCT 9–11 • 75K+ EXPECTED AUDIENCE',
      description:
        'A massive 3-day food & entertainment event spanning ~4 acres at Gachibowli Stadium, Hyderabad (3 PM–1 AM), organized by Hanfim Foods LLP in official partnership with the Telangana Government.',
      highlights: [
        'Organized in partnership with Telangana Government',
        '75,000+ expected audience across 3 action-packed days',
        'Onboarded premier food brands: Pista House, Bhai Ki Chai, Cream Stone, KFC & more',
        'End-to-end execution: stall allocation, vendor logistics, sponsorship outreach & crowd operations'
      ],
      tags: ['Event Operations', 'Business Development', 'Govt Partnership', 'Brand Onboarding', 'Marketing Strategy'],
      featured: true
    },
    {
      index: '02',
      title: 'Tap-It.in',
      subtitle: 'NFC-Powered Digital Connection Startup',
      link: 'https://tap-it.in',
      role: 'Founder & Product Lead',
      badge: 'ACTIVE STARTUP • FOUNDER',
      coreIdea: '"Turn everyday touchpoints into digital connections with one tap."',
      isCaseStudy: true,
      caseStudy: {
        problem: 'Traditional paper business cards get lost or tossed, while offline businesses struggle to collect instant Google Reviews at physical counters.',
        solution: 'Smart NFC + QR hardware products that trigger instant digital profile sharing, instant Google Review prompts, and social connections with a single tap.',
        products: 'Custom NFC Business Cards, Keychains, Standee Google Review Cards, Digital Profile Hubs.',
        role: 'Spearheaded product architecture, manufacturer sourcing, web platform, brand identity, and direct sales execution.'
      },
      tags: ['NFC Tech', 'Hardware Startup', 'Founder', 'Product Strategy', 'E-Commerce'],
      featured: true
    },
    {
      index: '03',
      title: 'Ministry of Cheese',
      subtitle: 'Food Retail & Branch Operations Leadership',
      role: 'Operations Head / Executive (Oct 2025 – Present)',
      badge: 'OPERATIONS LEADERSHIP',
      description:
        'Overseeing branch operations, supply chain inventory, vendor coordination, staff execution, and customer experience. Spearheaded the Ministry of Cheese campus canteen renovation project in collaboration with EdVenture Park.',
      highlights: [
        'Streamlined daily branch operations & inventory procurement',
        'Managed cross-functional team coordination & service delivery standards',
        'Led canteen space transformation & modern food setup execution'
      ],
      tags: ['Operations Head', 'Branch Management', 'Vendor Logistics', 'Customer Experience', 'Team Leadership'],
      featured: false
    },
    {
      index: '04',
      title: 'AI & Web Experiments',
      subtitle: 'Explorations in Agentic AI, Vibe Coding & Tech Content',
      role: 'Builder & Tech Creator',
      badge: 'INNOVATION & CONTENT',
      description:
        'Building functional web prototypes, AI agent workflows, and prompt engineering systems while running "alidecodes" — a content initiative breaking down AI, agentic systems, and emerging technologies simply.',
      highlights: [
        'Hands-on building with Vibe Coding, Cursor, Antigravity & LLM APIs',
        'Designing autonomous agent prompt pipelines & micro-SaaS concepts',
        'Creator of "alidecodes" tech educational content'
      ],
      tags: ['Agentic AI', 'AI Agents', 'Vibe Coding', 'Front-End Prototypes', 'alidecodes'],
      featured: false
    }
  ];

  return (
    <section id="work" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-ink/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-code text-clay uppercase tracking-widest mb-3">
            <Layers className="w-4 h-4 text-honey" />
            <span>01 / Selected Work</span>
          </div>
          <h2 className="font-serif-display font-bold text-4xl md:text-5xl lg:text-6xl text-ink">
            Featured Projects & Ventures
          </h2>
        </div>
        <p className="text-warmgrey text-sm md:text-base max-w-md mt-4 md:mt-0">
          Real products, high-stakes events, and entrepreneurial ventures built with execution focus.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="space-y-12">
        {projects.map((project) => (
          <GlareCard
            key={project.title}
            className="bg-surface rounded-3xl border border-ink/10 shadow-soft hover:shadow-card-hover hover:border-honey/50 transition-all duration-300 p-6 md:p-10"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-ink/10">
              <div className="flex items-center gap-4">
                <span className="text-xl md:text-2xl font-mono-code font-bold text-clay">
                  {project.index}
                </span>
                <span className="text-xs font-mono-code bg-cream px-3 py-1 rounded-full text-ink border border-ink/10 uppercase tracking-wider font-semibold">
                  {project.badge}
                </span>
              </div>

              {/* Links */}
              <div className="flex items-center gap-3">
                {project.instagram && (
                  <a
                    href={project.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono-code text-warmgrey hover:text-ink transition-colors flex items-center gap-1 bg-cream/70 px-3 py-1.5 rounded-full border border-ink/5"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3 h-3 text-honey" />
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-ink text-cream hover:bg-honey hover:text-ink px-4 py-2 rounded-full text-xs font-mono-code font-semibold transition-all duration-300 shadow-sm"
                  >
                    <span>Visit Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Main Content Area */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Title, Subtitle, Role */}
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <h3 className="font-serif-display font-bold text-2xl md:text-4xl text-ink">
                    {project.title}
                  </h3>
                  <p className="text-clay text-sm md:text-base font-medium mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-cream/60 border border-ink/5 space-y-1">
                  <div className="text-[11px] font-mono-code uppercase text-warmgrey">
                    His Role & Responsibility
                  </div>
                  <div className="text-xs md:text-sm font-semibold text-ink">
                    {project.role}
                  </div>
                </div>

                {project.coreIdea && (
                  <div className="p-4 rounded-2xl bg-honey/15 border border-honey/30 italic text-ink text-xs md:text-sm font-medium">
                    {project.coreIdea}
                  </div>
                )}
              </div>

              {/* Right Column: Case Study / Detailed Highlights */}
              <div className="lg:col-span-7 space-y-6">
                {project.isCaseStudy ? (
                  /* Case Study Breakdown for Tap-It.in */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-cream/80 border border-ink/5 space-y-1.5">
                      <div className="text-xs font-mono-code text-clay font-bold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-clay"></span>
                        PROBLEM
                      </div>
                      <p className="text-xs md:text-sm text-warmgrey leading-relaxed">
                        {project.caseStudy.problem}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-cream/80 border border-ink/5 space-y-1.5">
                      <div className="text-xs font-mono-code text-honey font-bold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-honey"></span>
                        SOLUTION
                      </div>
                      <p className="text-xs md:text-sm text-warmgrey leading-relaxed">
                        {project.caseStudy.solution}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-cream/80 border border-ink/5 space-y-1.5">
                      <div className="text-xs font-mono-code text-ink font-bold flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-clay" />
                        PRODUCTS
                      </div>
                      <p className="text-xs md:text-sm text-warmgrey leading-relaxed">
                        {project.caseStudy.products}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-cream/80 border border-ink/5 space-y-1.5">
                      <div className="text-xs font-mono-code text-ink font-bold flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-honey" />
                        EXECUTION ROLE
                      </div>
                      <p className="text-xs md:text-sm text-warmgrey leading-relaxed">
                        {project.caseStudy.role}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Standard Highlights List */
                  <div className="space-y-4">
                    <p className="text-sm md:text-base text-ink leading-relaxed font-light">
                      {project.description}
                    </p>
                    <ul className="space-y-2.5">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-warmgrey">
                          <CheckCircle2 className="w-4 h-4 text-honey shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Category Tags */}
                <div className="pt-4 border-t border-ink/5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono-code bg-cream text-clay px-3 py-1 rounded-lg border border-ink/5"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </GlareCard>
        ))}
      </div>
    </section>
  );
}

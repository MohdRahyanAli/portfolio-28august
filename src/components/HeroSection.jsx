import React, { useState, useEffect } from 'react';
import { ArrowDown, ExternalLink, Sparkles, Zap, Flame } from 'lucide-react';

export default function HeroSection() {
  // Sequence stages: 'blank' | 'drawing' | 'filling' | 'ready'
  const [loadStage, setLoadStage] = useState('blank');

  useEffect(() => {
    // 1. Pause briefly while screen renders blank cream background
    const timer1 = setTimeout(() => {
      setLoadStage('drawing');
    }, 400);

    // 2. Wipe fill phase after outline drawing
    const timer2 = setTimeout(() => {
      setLoadStage('filling');
    }, 2200);

    // 3. Reveal rest of hero content (subtext, CTAs, chips)
    const timer3 = setTimeout(() => {
      setLoadStage('ready');
    }, 3100);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col justify-between px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
      
      {/* Top Eyebrow Badge */}
      <div className="mb-6 md:mb-8">
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-ink/10 shadow-sm transition-all duration-700 ${
            loadStage === 'ready' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-honey animate-pulse"></span>
          <span className="text-xs font-mono-code uppercase tracking-widest text-clay font-bold">
            CSE × AI × ENTREPRENEURSHIP
          </span>
        </div>
      </div>

      {/* Main Headline Container with Stroke Text Animation */}
      <div className="relative my-auto">
        <div className="min-h-[160px] sm:min-h-[200px] md:min-h-[260px] flex items-center">
          
          {/* Animated SVG Stroke Text during loading stages */}
          {loadStage !== 'ready' ? (
            <svg
              className="w-full h-auto overflow-visible select-none"
              viewBox="0 0 1000 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="honeyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#211D17" />
                  <stop offset="70%" stopColor="#8A5A34" />
                  <stop offset="100%" stopColor="#E3A857" />
                </linearGradient>
              </defs>
              
              <text
                x="0"
                y="80"
                fontFamily="Fraunces, Georgia, serif"
                fontWeight="700"
                fontSize="68"
                stroke="#211D17"
                strokeWidth="2"
                fill={loadStage === 'filling' ? '#211D17' : 'transparent'}
                className="transition-all duration-1000 ease-out"
                style={{
                  strokeDasharray: 1000,
                  strokeDashoffset: loadStage === 'blank' ? 1000 : 0,
                  transition: 'stroke-dashoffset 1.8s ease-in-out, fill 0.8s ease-in-out'
                }}
              >
                I build digital products,
              </text>
              <text
                x="0"
                y="170"
                fontFamily="Fraunces, Georgia, serif"
                fontWeight="700"
                fontSize="68"
                stroke="#211D17"
                strokeWidth="2"
                fill={loadStage === 'filling' ? '#211D17' : 'transparent'}
                className="transition-all duration-1000 ease-out"
                style={{
                  strokeDasharray: 1000,
                  strokeDashoffset: loadStage === 'blank' ? 1000 : 0,
                  transition: 'stroke-dashoffset 1.8s ease-in-out 0.3s, fill 0.8s ease-in-out 0.3s'
                }}
              >
                businesses & experiences.
              </text>
            </svg>
          ) : (
            /* Final Rendered Responsive Headline */
            <h1 className="font-serif-display font-bold text-4xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight text-ink leading-[1.08] transition-opacity duration-700">
              I build digital products,{' '}
              <span className="italic text-clay decoration-honey underline decoration-2 underline-offset-8">
                businesses
              </span>{' '}
              & experiences.
            </h1>
          )}
        </div>

        {/* Supporting Line & CTAs (Fade Up after load sequence) */}
        <div
          className={`mt-8 md:mt-12 transition-all duration-1000 transform ${
            loadStage === 'ready'
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <p className="text-lg md:text-2xl text-warmgrey max-w-3xl font-light leading-relaxed">
            Computer Science student exploring AI, startups and technology while building real-world products and experiences.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group flex items-center gap-3 bg-ink text-cream px-7 py-4 rounded-full font-medium shadow-soft hover:bg-honey hover:text-ink transition-all duration-300 hover:scale-[1.02]"
            >
              <span>View my work</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-3 bg-surface hover:bg-surface-hover text-ink px-7 py-4 rounded-full font-medium border border-ink/15 hover:border-honey transition-all duration-300 hover:scale-[1.02]"
            >
              <span>Let's connect</span>
              <Sparkles className="w-4 h-4 text-honey" />
            </a>
          </div>
        </div>
      </div>

      {/* "Currently Building" Interactive Chips Bar */}
      <div
        className={`mt-16 pt-8 border-t border-ink/10 transition-all duration-1000 delay-200 transform ${
          loadStage === 'ready'
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono-code text-warmgrey uppercase tracking-wider">
            <Flame className="w-4 h-4 text-honey animate-bounce" />
            <span>Currently Building</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Chip 1: Grand Food Fest */}
            <a
              href="https://grandfoodfest.com"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 bg-surface border border-ink/10 hover:border-honey px-4 py-2.5 rounded-2xl shadow-sm hover:shadow-honey transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping"></div>
              <div className="text-left">
                <div className="text-xs font-bold text-ink flex items-center gap-1.5">
                  Grand Food Fest (GFF)
                  <ExternalLink className="w-3 h-3 text-clay opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-[11px] font-mono-code text-warmgrey">
                  75k+ Audience Festival • Operations
                </div>
              </div>
            </a>

            {/* Chip 2: Tap-It.in */}
            <a
              href="https://tap-it.in"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 bg-surface border border-ink/10 hover:border-honey px-4 py-2.5 rounded-2xl shadow-sm hover:shadow-honey transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-honey"></div>
              <div className="text-left">
                <div className="text-xs font-bold text-ink flex items-center gap-1.5">
                  Tap-It.in
                  <ExternalLink className="w-3 h-3 text-clay opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-[11px] font-mono-code text-warmgrey">
                  NFC Digital Connection Startup • Founder
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

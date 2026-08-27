import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles, Code2, Briefcase, User, Mail, Zap } from 'lucide-react';

export default function BubbleMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Selected Work', href: '#work', icon: Briefcase, index: '01' },
    { label: 'Experience', href: '#experience', icon: Zap, index: '02' },
    { label: 'What I Do', href: '#what-i-do', icon: Code2, index: '03' },
    { label: 'About Rahyan', href: '#about', icon: User, index: '04' },
    { label: 'Contact', href: '#contact', icon: Mail, index: '05' },
  ];

  const handleNavClick = (href) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Floating Header Navigation Bubble Bar */}
      <header className="fixed top-5 left-0 right-0 z-40 px-4 md:px-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Bubble */}
          <a
            href="#hero"
            className="pointer-events-auto group flex items-center gap-3 bg-surface/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-ink/10 shadow-soft hover:shadow-honey transition-all duration-300 hover:scale-105"
          >
            <div className="w-8 h-8 rounded-full bg-ink text-cream flex items-center justify-center font-serif-display font-bold text-sm group-hover:bg-honey group-hover:text-ink transition-colors duration-300">
              RA
            </div>
            <span className="font-serif-display font-bold text-sm tracking-tight text-ink">
              Rahyan Ali
            </span>
            <span className="inline-block w-2 h-2 rounded-full bg-honey animate-pulse"></span>
          </a>

          {/* Right Bubble Controls */}
          <div className="pointer-events-auto flex items-center gap-3">
            {/* Quick Contact Badge on Desktop */}
            <a
              href="#contact"
              className="hidden sm:flex items-center gap-2 bg-surface/80 backdrop-blur-md text-xs font-mono-code text-ink/80 px-4 py-2.5 rounded-full border border-ink/10 hover:border-honey hover:text-ink transition-all duration-300 hover:scale-105"
            >
              <span>Available for projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-honey" />
            </a>

            {/* Menu Toggle Bubble */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="flex items-center gap-2.5 bg-ink text-cream px-5 py-2.5 rounded-full shadow-soft hover:bg-honey hover:text-ink transition-all duration-300 hover:scale-105"
            >
              <span className="text-xs font-mono-code uppercase tracking-wider font-semibold">
                {isOpen ? 'Close' : 'Menu'}
              </span>
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Pill Overlay */}
      <div
        className={`fixed inset-0 z-30 transition-all duration-500 flex items-center justify-center p-4 md:p-8 ${
          isOpen
            ? 'opacity-100 pointer-events-auto backdrop-blur-xl bg-ink/75'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`w-full max-w-2xl bg-surface border border-honey/30 rounded-3xl p-6 md:p-10 shadow-2xl transition-all duration-500 transform ${
            isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
          }`}
        >
          {/* Header inside modal */}
          <div className="flex items-center justify-between pb-6 border-b border-ink/10 mb-8">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-honey" />
              <span className="text-xs font-mono-code text-warmgrey uppercase tracking-widest">
                Navigation Menu
              </span>
            </div>
            <span className="text-xs font-mono-code text-clay">
              Hyderabad, TG (IST)
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="w-full group flex items-center justify-between p-4 rounded-2xl bg-cream/50 hover:bg-honey/15 border border-ink/5 hover:border-honey/40 transition-all duration-300 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono-code text-clay font-bold group-hover:text-honey transition-colors">
                      {item.index}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-surface border border-ink/10 flex items-center justify-center group-hover:bg-honey group-hover:border-honey transition-colors">
                      <Icon className="w-4 h-4 text-ink" />
                    </div>
                    <span className="font-serif-display font-semibold text-xl md:text-2xl text-ink group-hover:translate-x-1.5 transition-transform">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-warmgrey group-hover:text-honey group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </button>
              );
            })}
          </nav>

          {/* Footer inside modal */}
          <div className="mt-8 pt-6 border-t border-ink/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono-code text-warmgrey gap-4">
            <div>
              <span>Mohd Rahyan Ali</span>
              <span className="mx-2">•</span>
              <span className="text-clay font-medium">CSE × AI × Entrepreneurship</span>
            </div>
            <a
              href="mailto:mohdrahyanali07@gmail.com"
              className="text-ink hover:text-honey transition-colors underline"
            >
              mohdrahyanali07@gmail.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

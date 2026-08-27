import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink text-cream pt-16 pb-12 px-4 md:px-8 border-t border-ink/20">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-cream/10">
          <div>
            <span className="text-xs font-mono-code uppercase tracking-widest text-honey">
              CSE × AI × ENTREPRENEURSHIP
            </span>
            <h2 className="font-serif-display font-bold text-3xl md:text-5xl text-cream tracking-tight mt-1">
              MOHD RAHYAN ALI
            </h2>
            <p className="text-xs font-mono-code text-cream/60 mt-2">
              Hyderabad, Telangana, India
            </p>
          </div>

          {/* Quick Links & Back to Top */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex flex-wrap items-center gap-6 text-xs font-mono-code text-cream/70">
              <a
                href="mailto:mohdrahyanali07@gmail.com"
                className="hover:text-honey transition-colors"
              >
                Email
              </a>
              <a
                href="tel:9346172059"
                className="hover:text-honey transition-colors"
              >
                +91 9346172059
              </a>
              <a
                href="https://www.linkedin.com/in/mohd-rahyan-ali-8b0284319"
                target="_blank"
                rel="noreferrer"
                className="hover:text-honey transition-colors"
              >
                LinkedIn
              </a>
            </div>

            <button
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="w-10 h-10 rounded-full bg-cream/10 hover:bg-honey hover:text-ink text-cream flex items-center justify-center transition-all duration-300"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono-code text-cream/50 gap-4">
          <div className="flex items-center gap-2">
            <span>Built with curiosity + code.</span>
          </div>
          <div>
            © 2026 Mohd Rahyan Ali. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}

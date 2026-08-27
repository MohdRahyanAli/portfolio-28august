import React from 'react';

export default function LogoLoop({ items }) {
  return (
    <div className="relative w-full overflow-hidden py-6 bg-surface/50 border-y border-ink/10 group">
      {/* Left and Right Fade Out Mask Gradients */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-cream to-transparent"></div>
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-cream to-transparent"></div>

      {/* Scrolling Container */}
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {/* First Loop Copy */}
        <div className="flex items-center gap-12 md:gap-16 px-6">
          {items.map((item, index) => (
            <div
              key={`loop1-${index}`}
              className="flex items-center gap-3 text-ink/75 hover:text-ink transition-colors duration-300 select-none"
            >
              <div className="w-9 h-9 rounded-xl bg-cream border border-ink/10 flex items-center justify-center font-serif-display font-bold text-sm text-clay group-hover:border-honey">
                {item.logoText || item.name.charAt(0)}
              </div>
              <span className="font-serif-display font-semibold text-base md:text-lg tracking-tight whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        {/* Duplicate Loop Copy for seamless infinite scroll */}
        <div className="flex items-center gap-12 md:gap-16 px-6">
          {items.map((item, index) => (
            <div
              key={`loop2-${index}`}
              className="flex items-center gap-3 text-ink/75 hover:text-ink transition-colors duration-300 select-none"
            >
              <div className="w-9 h-9 rounded-xl bg-cream border border-ink/10 flex items-center justify-center font-serif-display font-bold text-sm text-clay group-hover:border-honey">
                {item.logoText || item.name.charAt(0)}
              </div>
              <span className="font-serif-display font-semibold text-base md:text-lg tracking-tight whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

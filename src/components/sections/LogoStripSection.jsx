import React from 'react';
import LogoLoop from '../LogoLoop';

export default function LogoStripSection() {
  const orgs = [
    { name: 'Grand Food Fest', logoText: 'GFF' },
    { name: 'Tap-It.in', logoText: 'TAP' },
    { name: 'Ministry of Cheese', logoText: 'MOC' },
    { name: 'EdVenture Park', logoText: 'EVP' },
    { name: 'Wynter Beauty', logoText: 'WB' },
    { name: 'Triumphs of Talent', logoText: 'TOT' },
    { name: 'Code for India', logoText: 'CFI' },
    { name: 'TechShala', logoText: 'TS' }
  ];

  return (
    <section className="py-12 my-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-6">
        <p className="text-xs font-mono-code uppercase tracking-widest text-warmgrey text-center">
          Organizations, Startups & Initiatives Worked With
        </p>
      </div>
      <LogoLoop items={orgs} />
    </section>
  );
}

import React from 'react';
import { Check } from 'lucide-react';
import { PACKAGES } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="relative bg-[#0D0D0F] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D4AF37]">
            Commission Tiers
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-gold-shimmer">
            Curated Design Packages
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B8A99A]">
            Transparent creative retainers tailored to the scale, architectural complexity, and
            material ambitions of your residence.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((tier) => (
            <article
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-2xl p-8 transition-all duration-300 ${
                tier.featured
                  ? 'border border-[#D4AF37]/75 bg-gradient-to-b from-[#1A1815] via-[#141418] to-[#111114] shadow-[0_25px_70px_rgba(212,175,55,0.14)]'
                  : 'border border-[#D4AF37]/20 bg-[#141419]/80 hover:border-[#D4AF37]/50'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-xs tracking-[0.2em] uppercase text-[#E0B1A0]">
                    {tier.subtitle}
                  </p>
                  {tier.featured && (
                    <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
                      Most Commissioned
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-serif text-3xl font-medium text-[#F8F3EA]">
                  {tier.name}
                </h3>

                <div className="mt-6 flex items-baseline gap-2.5 border-b border-[#F8F3EA]/10 pb-6">
                  <span className="font-serif text-4xl font-semibold tabular-nums text-gold-shimmer">
                    {tier.price}
                  </span>
                  <span className="text-xs text-[#B8A99A]">{tier.unit}</span>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-[#B8A99A]">
                  {tier.description}
                </p>

                <ul className="mt-7 space-y-3.5">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-[#F8F3EA]/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-2">
                <MagneticButton
                  type="button"
                  onClick={() => onSelectPackage(tier.name)}
                  cursorLabel="Select"
                  className={`w-full rounded-full px-6 py-3.5 text-sm font-medium btn-shimmer transition-all ${
                    tier.featured
                      ? 'bg-gradient-to-r from-[#D4AF37] via-[#EBD078] to-[#E0B1A0] text-[#0D0D0F] shadow-[0_10px_30px_rgba(212,175,55,0.28)]'
                      : 'border border-[#D4AF37]/50 bg-transparent text-[#F8F3EA] hover:bg-[#D4AF37] hover:text-[#0D0D0F]'
                  }`}
                >
                  Select {tier.name} Package
                </MagneticButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

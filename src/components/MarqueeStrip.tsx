import React from 'react';

const MARQUEE_ITEMS = [
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Office',
  'Villa',
  'Penthouse',
  'Bespoke Lighting',
  'Travertine & Brass',
];

export const MarqueeStrip: React.FC = () => {
  return (
    <div
      aria-label="Design Specialties"
      className="relative overflow-hidden border-y border-[#D4AF37]/25 bg-[#121216] py-5"
    >
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
            {MARQUEE_ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center">
                <span className="px-6 sm:px-9 font-serif text-lg sm:text-2xl tracking-[0.12em] uppercase text-[#F8F3EA]/85 transition-colors hover:text-[#D4AF37]">
                  {item}
                </span>
                <span className="text-[#D4AF37] text-sm" aria-hidden="true">
                  •
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

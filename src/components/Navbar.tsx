import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Packages', href: '#packages' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D0D0F]/80 backdrop-blur-xl border-b border-[#D4AF37]/20 py-3.5 shadow-[0_10px_35px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#0D0D0F]/80 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#hero"
          data-cursor="Explore"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-gold-shimmer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
        >
          CASA NOVA
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-normal text-[#F8F3EA]/80"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-cursor=""
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F8F3EA] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-gradient-to-r from-[#D4AF37] to-[#E0B1A0] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            type="button"
            onClick={onBookClick}
            cursorLabel="Book"
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/15 px-5 py-2 text-xs font-medium tracking-[0.08em] text-[#F8F3EA] btn-shimmer transition-colors duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0D0D0F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            Book Consultation
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#0D0D0F]/70 text-[#F8F3EA] transition-colors hover:border-[#D4AF37]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D4AF37]/20 bg-[#0D0D0F]/95 backdrop-blur-xl px-6 py-6">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#F8F3EA]/90 border-b border-[#F8F3EA]/10 hover:text-[#D4AF37]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 w-full rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8C967] to-[#E0B1A0] px-6 py-3 text-sm font-medium text-[#0D0D0F]"
            >
              Book Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

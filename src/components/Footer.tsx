import React, { useState } from 'react';
import { ArrowRight, Instagram, Linkedin, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer className="relative bg-[#0D0D0F] pt-2 pb-12 text-[#F8F3EA]">
      {/* Animated gold shimmer divider */}
      <div className="gold-divider-shimmer h-[1px] w-full" />

      <div className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              className="font-serif text-2xl font-semibold tracking-[0.16em] text-gold-shimmer"
            >
              CASA NOVA
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8A99A]">
              Where Spaces Become Stories. Bespoke residential architecture, sculptural lighting,
              and timeless material craft across Europe and the Middle East.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Casa Nova on Instagram"
                data-cursor=""
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#F8F3EA]/80 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Casa Nova on LinkedIn"
                data-cursor=""
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#F8F3EA]/80 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#projects"
                aria-label="Casa Nova Monograph Archive"
                data-cursor=""
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#F8F3EA]/80 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Studio Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-4">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37]">Atelier</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B8A99A]">
                <li>
                  <a href="#about" className="hover:text-[#F8F3EA] transition-colors">
                    Our Philosophy
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#F8F3EA] transition-colors">
                    Disciplines
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-[#F8F3EA] transition-colors">
                    Featured Projects
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#F8F3EA] transition-colors">
                    Design Process
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37]">Commissions</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B8A99A]">
                <li>
                  <a href="#packages" className="hover:text-[#F8F3EA] transition-colors">
                    Essential Suite
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-[#F8F3EA] transition-colors">
                    Premium Residence
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-[#F8F3EA] transition-colors">
                    Royal Estate
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F8F3EA] transition-colors">
                    Book Consultation
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
              Seasonal Monograph
            </p>
            <p className="mt-3 text-sm text-[#B8A99A]">
              Receive private invitations to new residence unveilings and material study notes.
            </p>

            <form onSubmit={handleSubscribe} noValidate className="mt-5">
              <div className="flex items-center rounded-full border border-[#D4AF37]/35 bg-[#15151A] p-1.5 focus-within:border-[#D4AF37]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Your email address"
                  aria-label="Email address for Casa Nova monograph"
                  className="w-full bg-transparent px-4 py-2 text-sm text-[#F8F3EA] placeholder:text-[#B8A99A]/70 outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E0B1A0] text-[#0D0D0F] transition-transform hover:scale-105"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {status === 'error' && (
                <p className="mt-2 text-xs text-[#E0B1A0]">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'subscribed' && (
                <p className="mt-2 text-xs text-[#D4AF37]">
                  Welcome to the Casa Nova Private Monograph.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F8F3EA]/10 pt-8 text-xs text-[#B8A99A] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CASA NOVA Interior Architecture. All rights reserved.</p>
          <p>Milan · London · Dubai</p>
        </div>
      </div>
    </footer>
  );
};

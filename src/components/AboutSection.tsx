import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onExploreServices: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onExploreServices }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryImgRef = useRef<HTMLDivElement>(null);
  const secondaryImgRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [err1, setErr1] = useState(false);
  const [err2, setErr2] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (primaryImgRef.current) {
        gsap.fromTo(
          primaryImgRef.current,
          { y: 28 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }
      if (secondaryImgRef.current) {
        gsap.fromTo(
          secondaryImgRef.current,
          { y: -22 },
          {
            y: 34,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }
      if (copyRef.current) {
        gsap.from(copyRef.current.children, {
          opacity: 0,
          y: 26,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: copyRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0D0D0F] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left: Overlapping Parallax Image Composition */}
        <div className="relative lg:col-span-6 pb-12 sm:pb-16">
          <div
            ref={primaryImgRef}
            data-cursor="Explore"
            className="relative z-10 w-[84%] overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#16161A] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          >
            {!err1 ? (
              <img
                src={IMAGES.atelierOffice}
                alt="Casa Nova design atelier with smoked walnut paneling and travertine executive table"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setErr1(true)}
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            ) : (
              <div className="aspect-[3/4] w-full bg-gradient-to-br from-[#1B1B20] to-[#0F3D3E]/50 p-8 flex items-end">
                <span className="font-serif text-xl text-[#D4AF37]">Milan Design Atelier</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/55 via-transparent to-transparent" />
          </div>

          {/* Overlapping secondary detail frame */}
          <div
            ref={secondaryImgRef}
            data-cursor="View"
            className="absolute right-0 bottom-0 z-20 w-[56%] overflow-hidden rounded-2xl border border-[#E0B1A0]/45 bg-[#16161A] shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
          >
            {!err2 ? (
              <img
                src={IMAGES.marbleKitchen}
                alt="Bookmatched Calacatta gold marble island detail crafted by Casa Nova"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setErr2(true)}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            ) : (
              <div className="aspect-[4/3] w-full bg-[#1C1B1F] p-6 flex items-end">
                <span className="font-serif text-lg text-[#E0B1A0]">Calacatta Gold Craft</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Editorial Story */}
        <div ref={copyRef} className="lg:col-span-6 lg:pl-6">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D4AF37]">
            Our Philosophy · Est. 2012
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-medium leading-[1.15] text-gold-shimmer">
            Architecture Shaped Around Emotion &amp; Light
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#F8F3EA]/80">
            Founded between Milan and London, CASA NOVA began with a singular conviction: luxury
            is never loud. It lives in the quiet dialogue between morning sunlight grazing honed
            travertine, the warmth of smoked European oak underfoot, and brass hardware that
            gathers character over decades.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#B8A99A]">
            Our studio brings together chartered architects, lighting choreographers, and master
            stone fabricators under one roof—delivering turnkey private residences and boutique
            commercial worlds with museum-caliber precision.
          </p>

          {/* Clean unboxed editorial highlights */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D4AF37]/20 pt-8 sm:grid-cols-3">
            <div>
              <p className="font-serif text-xl text-[#F8F3EA]">Materiality</p>
              <p className="mt-1 text-xs leading-relaxed text-[#B8A99A]">
                Quarry-selected Calacatta marble, Belgian linen, and cast brass.
              </p>
            </div>
            <div>
              <p className="font-serif text-xl text-[#F8F3EA]">Turnkey Rigor</p>
              <p className="mt-1 text-xs leading-relaxed text-[#B8A99A]">
                Single-point accountability from structural drawings to art hanging.
              </p>
            </div>
            <div>
              <p className="font-serif text-xl text-[#F8F3EA]">Bespoke Craft</p>
              <p className="mt-1 text-xs leading-relaxed text-[#B8A99A]">
                Custom joinery and sculptural lighting produced by heritage workshops.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <MagneticButton
              type="button"
              onClick={onExploreServices}
              cursorLabel="Explore"
              className="inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/60 bg-transparent px-7 py-3 text-sm font-medium text-[#F8F3EA] btn-shimmer transition-colors hover:bg-[#D4AF37] hover:text-[#0D0D0F] whitespace-nowrap shrink-0"
            >
              Explore Our Disciplines
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
};

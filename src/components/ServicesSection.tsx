import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Home,
  Building2,
  ChefHat,
  BedDouble,
  LampCeiling,
  Armchair,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  Home,
  Building2,
  ChefHat,
  BedDouble,
  LampCeiling,
  Armchair,
};

export const ServicesSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;
      gsap.from(gridRef.current.children, {
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative overflow-hidden bg-[#111115] py-24 lg:py-32"
    >
      {/* Ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#0F3D3E]/25 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#E0B1A0]">
              Studio Disciplines
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-gold-shimmer">
              Tailored Architectural Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8A99A]">
            Every commission unites spatial precision with tactile warmth—crafted from raw shell
            to final candlelit styling.
          </p>
        </div>

        <div className="gold-divider-shimmer my-12 h-[1px] w-full" />

        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <article
                key={service.index}
                data-cursor="Explore"
                className="group relative flex flex-col justify-between rounded-2xl border border-[#D4AF37]/20 bg-[#16161C]/75 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4AF37]/65 hover:shadow-[0_20px_50px_rgba(212,175,55,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37] transition-colors duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#0D0D0F]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-serif text-xl tabular-nums text-[#D4AF37]/65 transition-colors group-hover:text-[#D4AF37]">
                      {service.index}
                    </span>
                  </div>

                  <p className="mt-6 text-xs tracking-[0.16em] uppercase text-[#E0B1A0]/90">
                    {service.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#F8F3EA]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B8A99A]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#F8F3EA]/10 pt-4">
                  <p className="text-xs text-[#F8F3EA]/70">{service.deliverables}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

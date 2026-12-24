import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'center 50%',
              scrub: 1,
            },
          }
        );
      }
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#121216] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.24em] uppercase text-[#E0B1A0]">
            The Journey
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-gold-shimmer">
            From First Sketch to Final Key
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B8A99A]">
            A transparent five-chapter architectural methodology protecting timelines, craft
            standards, and peace of mind.
          </p>
        </div>

        {/* Animated Timeline Connector (Desktop) */}
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-[8%] right-[8%] h-[1px] bg-[#D4AF37]/20"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#D4AF37] via-[#F3DC96] to-[#E0B1A0]"
            />
          </div>

          <div
            ref={cardsRef}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5"
          >
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-[#D4AF37]/20 bg-[#17171D]/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#D4AF37]/60"
              >
                <div className="flex items-center justify-between lg:flex-col lg:items-start lg:gap-4">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37] bg-[#0D0D0F] font-serif text-base font-semibold tabular-nums text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.22)]">
                    {item.step}
                  </div>
                  <span className="text-xs tracking-[0.14em] uppercase text-[#E0B1A0] tabular-nums">
                    {item.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-medium text-[#F8F3EA]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8A99A]">
                  {item.summary}
                </p>

                <div className="mt-auto pt-5">
                  <div className="border-t border-[#F8F3EA]/10 pt-3">
                    <p className="text-xs text-[#D4AF37]/90">{item.deliverable}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

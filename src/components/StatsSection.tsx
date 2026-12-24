import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATS } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

export const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(() => STATS.map(() => 0));
  const animatedRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCounts(STATS.map((s) => s.value));
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 84%',
      once: true,
      onEnter: () => {
        if (animatedRef.current) return;
        animatedRef.current = true;

        STATS.forEach((stat, idx) => {
          const tracker = { val: 0 };
          gsap.to(tracker, {
            val: stat.value,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: () => {
              setCounts((prev) => {
                const next = [...prev];
                next[idx] = Math.round(tracker.val);
                return next;
              });
            },
          });
        });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Studio Milestones"
      className="border-y border-[#D4AF37]/20 bg-[#121216] py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 lg:grid-cols-4 lg:px-10">
        {STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className="flex flex-col items-start border-t border-[#D4AF37]/25 pt-5 lg:border-t-0 lg:border-l lg:border-[#D4AF37]/20 lg:pl-8 lg:pt-0 first:lg:border-l-0 first:lg:pl-0"
          >
            <p className="font-serif text-4xl sm:text-5xl font-medium tabular-nums text-gold-shimmer">
              {counts[idx]}
              {stat.suffix}
            </p>
            <p className="mt-2 text-sm font-medium tracking-wide text-[#F8F3EA]">
              {stat.label}
            </p>
            <p className="mt-1 text-xs text-[#B8A99A]">{stat.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

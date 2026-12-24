import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';

export const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6200);

    return () => window.clearInterval(timer);
  }, [paused]);

  const active = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-[#0F3D3E] py-24 lg:py-32 text-[#F8F3EA]"
    >
      {/* Subtle golden atmospheric vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(13,13,15,0.55),transparent_60%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs tracking-[0.24em] uppercase text-[#E0B1A0]">
              Client Perspectives
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[#F8F3EA]">
              Stories Told Through Living
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              data-cursor=""
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F8F3EA]/25 bg-[#0D0D0F]/35 text-[#F8F3EA] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              data-cursor=""
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F8F3EA]/25 bg-[#0D0D0F]/35 text-[#F8F3EA] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Auto-sliding Testimonial Card */}
        <div className="mt-12 rounded-2xl border border-[#D4AF37]/30 bg-[#0D0D0F]/45 p-8 sm:p-12 backdrop-blur-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1.5" aria-label={`${active.rating} out of 5 stars`}>
                  {Array.from({ length: active.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                    />
                  ))}
                </div>
                <Quote className="h-7 w-7 text-[#D4AF37]/45" aria-hidden="true" />
              </div>

              <blockquote className="mt-6 font-serif text-xl sm:text-2xl lg:text-[1.75rem] font-normal leading-relaxed text-[#F8F3EA]">
                &ldquo;{active.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#F8F3EA]/15 pt-6 sm:flex-row sm:items-end">
                <div>
                  <p className="font-serif text-lg font-medium text-[#F3DC96]">
                    {active.name}
                  </p>
                  <p className="mt-0.5 text-xs tracking-wide text-[#F8F3EA]/75">
                    {active.role} · {active.location} · {active.projectType}
                  </p>
                </div>
                <p className="text-xs font-medium text-[#E0B1A0]">{active.outcome}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators */}
          <div className="mt-8 flex items-center gap-2.5">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`View testimonial from ${item.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === index ? 'w-10 bg-[#D4AF37]' : 'w-3 bg-[#F8F3EA]/30 hover:bg-[#F8F3EA]/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

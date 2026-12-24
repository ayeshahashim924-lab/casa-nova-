import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { IMAGES } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onBookClick: () => void;
  onPortfolioClick: () => void;
  ready: boolean;
}

const HEADLINE_LINES = ['Where Spaces', 'Become Stories'];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookClick,
  onPortfolioClick,
  ready,
}) => {
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const [imgError, setImgError] = useState(false);

  // Subtle floating golden glitter motes across the hero
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -Math.random() * 0.28 - 0.08,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.02,
      hue: Math.random() > 0.35 ? '#F3DC96' : '#E0B1A0',
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        m.phase += m.speed;

        if (m.y < -10) {
          m.y = canvas.height + 10;
          m.x = Math.random() * canvas.width;
        }
        if (m.x < -10) m.x = canvas.width + 10;
        if (m.x > canvas.width + 10) m.x = -10;

        const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(m.phase));
        ctx.save();
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = m.hue;
        ctx.shadowColor = '#D4AF37';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  let runningCharIndex = 0;

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0D0D0F] pt-24 pb-16"
    >
      {/* Background luxury living room with slow Ken Burns cinema zoom */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {!imgError ? (
          <img
            src={IMAGES.heroLiving}
            alt="Casa Nova luxury penthouse living room with curved ivory boucle sofa and champagne gold chandelier"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover animate-ken-burns opacity-75"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#19181D] via-[#0F3D3E]/40 to-[#0D0D0F]" />
        )}

        {/* Measured contrast scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0F]/80 via-[#0D0D0F]/50 to-[#0D0D0F]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F]/80 via-transparent to-[#0D0D0F]/65" />
      </div>

      {/* Subtle golden glitter particles */}
      <canvas
        ref={particleCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
      />

      {/* Main Centered Editorial Content */}
      <div className="relative z-20 mx-auto max-w-6xl px-6 lg:px-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-xs sm:text-sm tracking-[0.26em] uppercase text-[#E0B1A0]"
        >
          Atelier of Architectural Living · Milan · London · Dubai
        </motion.p>

        {/* Letter-by-letter reveal headline with gold shimmer gradient */}
        <h1 className="mx-auto max-w-5xl font-serif text-4xl sm:text-6xl lg:text-[5.25rem] font-medium leading-[1.08] tracking-tight">
          {HEADLINE_LINES.map((line, lineIdx) => (
            <span key={line} className="block pb-1">
              {line.split('').map((char) => {
                const idx = runningCharIndex++;
                const isSpace = char === ' ';
                return (
                  <motion.span
                    key={`${lineIdx}-${idx}`}
                    initial={{ opacity: 0, y: 26, filter: 'blur(4px)' }}
                    animate={
                      ready
                        ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                        : { opacity: 1, y: 0, filter: 'blur(0px)' }
                    }
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.024,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block text-gold-shimmer ${isSpace ? 'w-3 sm:w-4' : ''}`}
                  >
                    {isSpace ? '\u00A0' : char}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-light leading-relaxed text-[#F8F3EA]/85"
        >
          We compose private residences, villas, and flagship sanctuaries where honed stone,
          sculptural bronze, and tailored light elevate everyday ritual into enduring art.
        </motion.p>

        {/* Hero Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <MagneticButton
            type="button"
            onClick={onBookClick}
            cursorLabel="Book"
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#EBD078] to-[#E0B1A0] px-7 py-3.5 text-sm font-medium tracking-wide text-[#0D0D0F] shadow-[0_12px_36px_rgba(212,175,55,0.28)] btn-shimmer transition-shadow duration-300 hover:shadow-[0_16px_44px_rgba(212,175,55,0.45)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            <span>Book Free Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            type="button"
            onClick={onPortfolioClick}
            cursorLabel="View"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#F8F3EA]/30 bg-[#0D0D0F]/55 backdrop-blur-md px-7 py-3.5 text-sm font-normal tracking-wide text-[#F8F3EA] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            <span>View Portfolio</span>
          </MagneticButton>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          data-cursor="Explore"
          className="mt-16 inline-flex flex-col items-center gap-2 text-xs tracking-[0.22em] uppercase text-[#B8A99A] transition-colors hover:text-[#D4AF37]"
        >
          <span>Discover the Atelier</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-[#D4AF37]" />
        </motion.a>
      </div>
    </section>
  );
};

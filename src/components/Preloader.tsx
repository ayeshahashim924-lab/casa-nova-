import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 180 : 1550;

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.9,
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-[#0D0D0F] px-6"
          aria-label="Loading Casa Nova"
        >
          {/* Architectural gold frame stroke drawing */}
          <div className="relative flex flex-col items-center">
            <svg
              viewBox="0 0 360 92"
              className="w-[260px] sm:w-[340px] h-auto overflow-visible"
              fill="none"
            >
              <defs>
                <linearGradient id="preloaderGold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B68D2C" />
                  <stop offset="50%" stopColor="#F3DC96" />
                  <stop offset="100%" stopColor="#E0B1A0" />
                </linearGradient>
              </defs>

              {/* Arch architectural crest */}
              <motion.path
                d="M148 36 C148 16, 212 16, 212 36"
                stroke="url(#preloaderGold)"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
              <motion.line
                x1="70"
                y1="36"
                x2="290"
                y2="36"
                stroke="url(#preloaderGold)"
                strokeWidth="0.75"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, ease: 'easeInOut' }}
              />

              {/* Animated SVG stroke text */}
              <motion.text
                x="180"
                y="72"
                textAnchor="middle"
                fontFamily="Playfair Display, Georgia, serif"
                fontSize="36"
                letterSpacing="7"
                stroke="url(#preloaderGold)"
                strokeWidth="0.9"
                fill="url(#preloaderGold)"
                initial={{ strokeDasharray: 320, strokeDashoffset: 320, fillOpacity: 0 }}
                animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
                transition={{
                  strokeDashoffset: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
                  fillOpacity: { duration: 0.6, delay: 0.65 },
                }}
              >
                CASA NOVA
              </motion.text>
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-3 text-xs tracking-[0.28em] uppercase text-[#B8A99A]"
            >
              Where Spaces Become Stories
            </motion.p>

            {/* Shimmer progress hairline */}
            <div className="mt-6 h-[1px] w-44 overflow-hidden bg-[#D4AF37]/20">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#D4AF37] via-[#F3DC96] to-[#E0B1A0]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

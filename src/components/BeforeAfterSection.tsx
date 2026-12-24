import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { IMAGES } from '../data/studioData';

export const BeforeAfterSection: React.FC = () => {
  const [position, setPosition] = useState(54);
  const [dragging, setDragging] = useState(false);
  const [beforeErr, setBeforeErr] = useState(false);
  const [afterErr, setAfterErr] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section className="relative bg-[#0D0D0F] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs tracking-[0.24em] uppercase text-[#D4AF37]">
              Architectural Metamorphosis
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-gold-shimmer">
              Before &amp; After Transformation
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B8A99A]">
            Drag the champagne-gold divider to witness the complete Mayfair salon restoration from
            raw concrete shell to finished emerald and travertine residence.
          </p>
        </div>

        {/* Interactive Comparison Slider */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          role="slider"
          tabIndex={0}
          aria-label="Before and after room transformation slider"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          data-cursor="Drag"
          className="relative mt-12 aspect-[16/10] sm:aspect-[16/9] w-full select-none overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#16161A] shadow-[0_30px_70px_rgba(0,0,0,0.7)] touch-none focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
        >
          {/* After layer (Base full width) */}
          {!afterErr ? (
            <img
              src={IMAGES.transformAfter}
              alt="After: Transformed luxury Mayfair salon with emerald velvet sofa and gold chandelier"
              referrerPolicy="no-referrer"
              onError={() => setAfterErr(true)}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F3D3E] to-[#0D0D0F]" />
          )}

          {/* Before layer (Clipped dynamically) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            {!beforeErr ? (
              <img
                src={IMAGES.transformBefore}
                alt="Before: Raw unrenovated apartment shell with concrete floors and plaster walls"
                referrerPolicy="no-referrer"
                onError={() => setBeforeErr(true)}
                draggable={false}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-[#242327]" />
            )}
          </div>

          {/* Labels */}
          <div className="pointer-events-none absolute top-4 left-4 z-20 rounded-md bg-[#0D0D0F]/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="text-xs tracking-[0.16em] uppercase text-[#F8F3EA]">
              Before · Raw Shell
            </span>
          </div>
          <div className="pointer-events-none absolute top-4 right-4 z-20 rounded-md bg-[#0D0D0F]/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="text-xs tracking-[0.16em] uppercase text-[#D4AF37]">
              After · Casa Nova
            </span>
          </div>

          {/* Golden vertical split line + handle */}
          <div
            aria-hidden="true"
            style={{ left: `${position}%` }}
            className="pointer-events-none absolute inset-y-0 z-30 -translate-x-1/2"
          >
            <div className="h-full w-[2px] bg-gradient-to-b from-[#D4AF37] via-[#F3DC96] to-[#E0B1A0] shadow-[0_0_16px_rgba(212,175,55,0.8)]" />
            <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F8F3EA] bg-gradient-to-br from-[#D4AF37] to-[#E0B1A0] text-[#0D0D0F] shadow-[0_0_24px_rgba(212,175,55,0.65)]">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

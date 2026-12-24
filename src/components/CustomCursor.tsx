import React, { useEffect, useRef, useState } from 'react';

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);

  const arrowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) {
      setEnabled(false);
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastSparkleX = -100;
    let lastSparkleY = -100;
    let rafId = 0;

    const particles: SparkleParticle[] = [];
    const sparkleColors = ['#D4AF37', '#F3DC96', '#E0B1A0', '#F8F3EA'];

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Update arrow & dot immediately for crisp responsiveness
      if (arrowRef.current) {
        arrowRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Check hovered element for data-cursor or interactive elements
      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setHoverLabel(cursorEl.getAttribute('data-cursor') || 'Explore');
      } else if (target?.closest('a, button, [role="button"], input, textarea, select')) {
        setHoverLabel('');
      } else {
        setHoverLabel(null);
      }

      // Emit faint golden sparkles along movement
      const dist = Math.hypot(mouseX - lastSparkleX, mouseY - lastSparkleY);
      if (dist > 14 && particles.length < 48) {
        lastSparkleX = mouseX;
        lastSparkleY = mouseY;
        particles.push({
          x: mouseX + (Math.random() - 0.5) * 6,
          y: mouseY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6 + 0.25,
          size: Math.random() * 2 + 0.9,
          alpha: 0.72,
          decay: 0.024 + Math.random() * 0.015,
          color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)],
        });
      }
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => {
      mouseX = -100;
      mouseY = -100;
      setHoverLabel(null);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);

    const tick = () => {
      // Smooth spring lag for the outer ring
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      // Render fading golden sparkle trail
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= p.decay;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  const hasText = Boolean(hoverLabel && hoverLabel.length > 0);
  const isInteractive = hoverLabel !== null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9996]"
      />

      {/* Outer lagging soft gold ring + View/Explore label */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9997] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
            hasText
              ? 'h-20 w-20 border-[#D4AF37]/80 bg-[#0D0D0F]/75 backdrop-blur-sm shadow-[0_0_24px_rgba(212,175,55,0.28)]'
              : isInteractive
                ? 'h-12 w-12 border-[#D4AF37]/75 bg-[#D4AF37]/10'
                : 'h-9 w-9 border-[#D4AF37]/45 bg-transparent'
          } ${isPressed ? 'scale-90' : 'scale-100'}`}
        >
          {hasText && (
            <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#F8F3EA]">
              {hoverLabel}
            </span>
          )}
        </div>
      </div>

      {/* Crisp gold arrow + dot tracking pointer immediately */}
      <div
        ref={arrowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] will-change-transform"
      >
        <div
          className={`transition-opacity duration-200 ${hasText ? 'opacity-30' : 'opacity-100'}`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="-translate-x-[2px] -translate-y-[2px] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
          >
            <path
              d="M4 3L19.5 11.2L12.2 13.4L9.8 20.5L4 3Z"
              fill="#D4AF37"
              stroke="#F8F3EA"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="block h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F3DC96] shadow-[0_0_8px_#D4AF37]" />
        </div>
      </div>
    </>
  );
};

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
  kind: 'snow' | 'heart';
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  const s = size;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(0, -s * 0.25, -s, -s * 0.25, -s, s * 0.35);
  ctx.bezierCurveTo(-s, s * 0.9, 0, s * 1.35, 0, s * 1.65);
  ctx.bezierCurveTo(0, s * 1.35, s, s * 0.9, s, s * 0.35);
  ctx.bezierCurveTo(s, -s * 0.25, 0, -s * 0.25, 0, s * 0.35);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

export function SnowfallCanvas({ intensity = 'normal' }: { intensity?: 'subtle' | 'normal' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = intensity === 'subtle' ? 42 : 70;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      const isHeart = idx % 5 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isHeart ? 3.2 + Math.random() * 2.2 : 0.9 + Math.random() * 2.2,
        vy: isHeart ? 0.22 + Math.random() * 0.42 : 0.25 + Math.random() * 0.65,
        vx: (Math.random() - 0.5) * 0.24,
        opacity: isHeart
          ? intensity === 'subtle'
            ? 0.16 + Math.random() * 0.18
            : 0.22 + Math.random() * 0.26
          : intensity === 'subtle'
            ? 0.15 + Math.random() * 0.28
            : 0.22 + Math.random() * 0.45,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.008 + Math.random() * 0.014,
        kind: isHeart ? 'heart' : 'snow',
      };
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.wobble += p.wobbleSpeed;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.wobble) * 0.24;

        if (p.y > height + 14) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x > width + 14) p.x = -12;
        if (p.x < -14) p.x = width + 12;

        if (p.kind === 'heart') {
          drawHeart(ctx, p.x, p.y, p.r, `rgba(218, 92, 118, ${p.opacity})`);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 244, 234, ${p.opacity})`;
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}

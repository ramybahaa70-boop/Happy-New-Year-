import { useMemo } from 'react';

interface CelebrationShimmerProps {
  active: boolean;
}

export function CelebrationShimmer({ active }: CelebrationShimmerProps) {
  const pieces = useMemo(() => {
    const colors = ['#e6ad3a', '#f7d88b', '#faf4e8', '#c99124', '#b83d49'];
    return Array.from({ length: 42 }, (_, idx) => ({
      id: idx,
      left: `${(idx * 2.4 + (idx % 5) * 3.1) % 100}%`,
      delay: `${(idx % 9) * 0.11}s`,
      duration: `${2.6 + (idx % 6) * 0.4}s`,
      size: idx % 3 === 0 ? 7 : 5,
      color: colors[idx % colors.length],
      round: idx % 2 === 0,
    }));
  }, []);

  if (!active) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="animate-shimmer-fall absolute top-0 block"
          style={{
            left: p.left,
            width: p.size,
            height: p.round ? p.size : p.size * 1.6,
            borderRadius: p.round ? '9999px' : '1px',
            backgroundColor: p.color,
            animationDelay: p.delay,
            ['--fall-duration' as string]: p.duration,
          }}
        />
      ))}
    </div>
  );
}

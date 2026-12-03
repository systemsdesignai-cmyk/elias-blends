import { useEffect, useRef, useState } from 'react';
import { useMotionEnvironment } from '../../hooks/useMotionEnvironment';

interface BarberStripeDividerProps {
  className?: string;
}

export function BarberStripeDivider({ className = '' }: BarberStripeDividerProps) {
  const { prefersReducedMotion, isTabVisible } = useMotionEnvironment();
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paused = prefersReducedMotion || !isTabVisible || !isInView;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative h-[5px] w-full overflow-hidden bg-[#060608] ${className}`}
    >
      <div
        className={`h-full w-[calc(100%+96px)] eb-barber-stripe-track opacity-95 ${
          paused ? 'eb-anim-paused' : ''
        }`}
      />
    </div>
  );
}

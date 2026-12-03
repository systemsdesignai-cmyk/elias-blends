import { useEffect, useState } from 'react';

export interface MotionEnvironment {
  prefersReducedMotion: boolean;
  isTabVisible: boolean;
  isLowPowerDevice: boolean;
}

function detectLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  const saveData = Boolean(nav.connection?.saveData);
  const slowNet =
    nav.connection?.effectiveType === '2g' ||
    nav.connection?.effectiveType === 'slow-2g';
  return cores <= 4 || memory <= 4 || saveData || slowNet;
}

/**
 * Tracks reduced-motion preference, tab visibility, and low-power device capability.
 * Intentionally avoids listening to window resize events so mobile browser chrome
 * show/hide never causes duplicate GSAP / ScrollTrigger re-initialization.
 */
export function useMotionEnvironment(): MotionEnvironment {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isTabVisible, setIsTabVisible] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.visibilityState === 'visible';
  });

  const [isLowPowerDevice] = useState<boolean>(() => detectLowPowerDevice());

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    const handleVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return {
    prefersReducedMotion,
    isTabVisible,
    isLowPowerDevice,
  };
}

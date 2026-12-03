import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isConfigured = false;

/**
 * Registers GSAP ScrollTrigger exactly once and configures mobile-safe defaults
 * (ignoreMobileResize prevents mobile URL-bar jitter; limitCallbacks cuts redundant triggers).
 */
export function ensureGsapConfigured(): void {
  if (isConfigured || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
    limitCallbacks: true,
  });
  isConfigured = true;
}

/**
 * Shared studio motion easing curves for consistent brand physics.
 */
export const STUDIO_EASE = {
  snappyOut: 'power4.out',
  glideInOut: 'power3.inOut',
  mechanicalSweep: 'expo.inOut',
  softFade: 'power2.out',
  weightedSettle: 'back.out(1.18)',
} as const;

/**
 * Checks whether an element is already scrolled past (above viewport) on mount/refresh,
 * so animations immediately resolve to their final revealed state and never strand hidden content.
 */
export function isAlreadyScrolledPast(element: HTMLElement): boolean {
  if (typeof window === 'undefined') return false;
  const rect = element.getBoundingClientRect();
  return rect.bottom < 0 || rect.top < window.innerHeight * 0.2;
}

export function refreshScrollTriggers(): void {
  if (typeof window === 'undefined') return;
  ensureGsapConfigured();
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}


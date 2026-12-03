import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { brandAssets } from '../../config/assets';
import { businessConfig } from '../../config/business';
import { useMotionEnvironment } from '../../hooks/useMotionEnvironment';
import { CrownMarkIcon } from '../ui/Icons';
import { IllustratedBarberPoleSvg, IllustratedClipperSvg } from './CartoonAssets';
import { ensureGsapConfigured, STUDIO_EASE } from './gsapConfig';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface CinematicIntroProps {
  isOpen: boolean;
  onComplete: () => void;
}

/**
 * 2.5-Second Branded Commercial Opening Sequence + Transition 01 (Barber Pole Portal)
 *
 * Uses exact Hero vertical offset (`pt-[64px] md:pt-[72px]`) and responsive split coordinates
 * so the final frame aligns naturally with HeroArrival underneath — eliminating visual jumps.
 * Runs `useLayoutEffect` for pre-paint GSAP initialization so there is zero initial flicker.
 */
export function CinematicIntro({ isOpen, onComplete }: CinematicIntroProps) {
  const { prefersReducedMotion, isTabVisible } = useMotionEnvironment();
  const overlayRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    onComplete();
  }, [onComplete]);

  useIsomorphicLayoutEffect(() => {
    if (!isOpen) return;
    completedRef.current = false;

    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    ensureGsapConfigured();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        onComplete: () => finishIntro(),
      });
      timelineRef.current = tl;

      // Pre-paint initial states — pure transform & opacity (zero layout reflow)
      gsap.set('.intro-stage-bg', { opacity: 1 });
      gsap.set('.intro-halftone', { opacity: 0 });
      gsap.set('.intro-slash-red', { xPercent: -26, opacity: 0 });
      gsap.set('.intro-slash-blue', { xPercent: 26, opacity: 0 });
      gsap.set('.intro-pole-depth', { y: 20, opacity: 0 });

      gsap.set('.intro-clipper-carriage', { xPercent: -14, y: 3, rotate: -6, opacity: 0 });
      gsap.set('.intro-blue-beam', { scaleX: 0, transformOrigin: 'left center', opacity: 0 });
      gsap.set('.intro-art-curtain', { scaleX: 1, transformOrigin: 'right center' });
      gsap.set('.intro-art-scale', { scale: 1.025, opacity: 1 });

      gsap.set('.intro-crown', { y: 8, opacity: 0 });
      gsap.set('.intro-wordmark-curtain', { scaleX: 1, transformOrigin: 'right center' });
      gsap.set('.intro-brush-lead', { xPercent: 0, opacity: 0 });
      gsap.set('.intro-slogan-top', { y: 14, opacity: 0 });
      gsap.set('.intro-slogan-bottom', { y: 16, opacity: 0 });

      // Transition 01 — Barber Pole Portal diagonal opposing blades
      gsap.set('.intro-portal-wrap', { opacity: 0 });
      gsap.set('.intro-portal-blade-a', { xPercent: -124 });
      gsap.set('.intro-portal-blade-b', { xPercent: 124 });

      // 0.00–0.38s: Anticipation + Clipper Ignition + Electric-Blue Guide Line
      tl.to('.intro-halftone', { opacity: 0.72, duration: 0.3, ease: 'power2.out' }, 0)
        .to(
          '.intro-clipper-carriage',
          { opacity: 1, xPercent: 0, y: 0, rotate: 0, duration: 0.24, ease: 'power3.out' },
          0.02
        )
        .to(
          '.intro-blue-beam',
          { opacity: 1, scaleX: 1, duration: 0.32, ease: STUDIO_EASE.glideInOut },
          0.08
        );

      // 0.38–0.90s: Synchronized Clipper Sweep & Authoritative Artwork Reveal
      tl.to(
        '.intro-clipper-carriage',
        { xPercent: 100, duration: 0.52, ease: STUDIO_EASE.glideInOut },
        0.38
      )
        .to(
          '.intro-art-curtain',
          { scaleX: 0, duration: 0.52, ease: STUDIO_EASE.glideInOut },
          0.38
        )
        .to(
          '.intro-art-scale',
          { scale: 1, duration: 0.58, ease: STUDIO_EASE.snappyOut },
          0.42
        )
        .to(
          '.intro-clipper-carriage',
          { xPercent: 118, rotate: 4, opacity: 0, duration: 0.16, ease: 'power2.in' },
          0.84
        )
        .to('.intro-blue-beam', { opacity: 0, duration: 0.2, ease: 'power2.out' }, 0.86);

      // 0.90–1.34s: Exit momentum motivates hero-matched ink slashes & rotating barber pole
      tl.to(
        '.intro-slash-blue',
        { xPercent: 0, opacity: 1, duration: 0.42, ease: STUDIO_EASE.snappyOut },
        0.9
      )
        .to(
          '.intro-slash-red',
          { xPercent: 0, opacity: 1, duration: 0.42, ease: STUDIO_EASE.snappyOut },
          0.95
        )
        .to(
          '.intro-pole-depth',
          { y: 0, opacity: 0.85, duration: 0.44, ease: STUDIO_EASE.snappyOut },
          0.98
        );

      // 1.34–1.84s: Crown + Ink-Mask Wordmark Brush Reveal
      tl.to('.intro-crown', { y: 0, opacity: 1, duration: 0.26, ease: STUDIO_EASE.snappyOut }, 1.32)
        .to('.intro-brush-lead', { opacity: 1, duration: 0.06 }, 1.36)
        .to(
          '.intro-wordmark-curtain',
          { scaleX: 0, duration: 0.44, ease: STUDIO_EASE.glideInOut },
          1.38
        )
        .to(
          '.intro-brush-lead',
          { xPercent: 100, duration: 0.44, ease: STUDIO_EASE.glideInOut },
          1.38
        )
        .to('.intro-brush-lead', { opacity: 0, duration: 0.12 }, 1.78);

      // 1.84–2.10s: Slogan Lockup ("BLEND IN." -> "STAND OUT.")
      tl.to(
        '.intro-slogan-top',
        { y: 0, opacity: 1, duration: 0.24, ease: STUDIO_EASE.snappyOut },
        1.82
      ).to(
        '.intro-slogan-bottom',
        { y: 0, opacity: 1, duration: 0.28, ease: STUDIO_EASE.snappyOut },
        1.92
      );

      // 2.10–2.54s: Transition 01 — Barber Pole Portal sweeps & parts cleanly into aligned Hero
      tl.to('.intro-portal-wrap', { opacity: 1, duration: 0.06 }, 2.1)
        .to(
          '.intro-portal-blade-a',
          { xPercent: -10, duration: 0.19, ease: 'power3.in' },
          2.1
        )
        .to(
          '.intro-portal-blade-b',
          { xPercent: 10, duration: 0.19, ease: 'power3.in' },
          2.1
        )
        // Fade intro canvas precisely at full portal closure so live Hero sits underneath ready
        .to('.intro-stage-bg', { opacity: 0, duration: 0.05 }, 2.26)
        .to(
          '.intro-portal-blade-a',
          { xPercent: -130, duration: 0.28, ease: 'power3.out' },
          2.29
        )
        .to(
          '.intro-portal-blade-b',
          { xPercent: 130, duration: 0.28, ease: 'power3.out' },
          2.29
        );
    }, overlayRef);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
      ctx.revert();
    };
  }, [isOpen, prefersReducedMotion, finishIntro]);

  if (!isOpen || prefersReducedMotion) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="false"
      aria-label="Elias Blends brand opening sequence"
      className="fixed inset-0 z-50 overflow-hidden select-none"
    >
      {/* Skip Control — Always Immediately Reachable */}
      <button
        type="button"
        onClick={finishIntro}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-40 inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#343446] bg-[#0B0B10]/92 px-4 py-2 text-[13px] font-bold tracking-[0.04em] text-[#F7F5F0] transition-colors hover:border-[#E11D2E] hover:bg-[#171722] cursor-pointer"
      >
        Skip Intro
      </button>

      {/* Main Intro Composition Stage — Mirrors Hero Offset & Grid for Seamless Zero-Jump Continuity */}
      <div className="intro-stage-bg absolute inset-0 bg-[#000000] pt-[64px] md:pt-[72px]">
        <div aria-hidden="true" className="intro-halftone pointer-events-none absolute inset-0 eb-halftone" />

        {/* Hero-Matched Diagonal Comic Ink Slashes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            className="intro-slash-red"
            d="M-40 145 L165 88 L95 245 L215 220 L-40 390 Z"
            fill="#E11D2E"
            fillOpacity="0.26"
          />
          <path
            className="intro-slash-blue"
            d="M1140 20 L1490 -30 L1490 430 L1185 520 L1305 260 Z"
            fill="#1446D8"
            fillOpacity="0.34"
          />
          <path
            className="intro-slash-red"
            d="M1010 530 L1480 430 L1480 570 L1080 635 Z"
            fill="#E11D2E"
            fillOpacity="0.24"
          />
        </svg>

        {/* Exact Hero Container, Padding & Responsive Split Alignment */}
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 pt-6 pb-10 md:pt-10 md:pb-14 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Authoritative Artwork Stage (Matches HeroArrival Coordinates Exactly) */}
            <div className="order-1 lg:order-2 lg:col-span-6 relative flex items-center justify-center">
              <IllustratedBarberPoleSvg
                paused={!isTabVisible}
                className="intro-pole-depth pointer-events-none hidden xl:block absolute -right-4 top-1/2 -translate-y-1/2 h-[195px] w-auto"
              />

              <div className="relative w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[560px] aspect-square flex items-center justify-center">
                <img
                  src={brandAssets.approvedLogoWithSlogan.src}
                  alt={brandAssets.approvedLogoWithSlogan.alt}
                  width={brandAssets.approvedLogoWithSlogan.width}
                  height={brandAssets.approvedLogoWithSlogan.height}
                  referrerPolicy="no-referrer"
                  className="intro-art-scale w-full h-full object-contain eb-logo-seamless mix-blend-lighten"
                />

                {/* GPU Curtain Synchronized Pixel-for-Pixel to Clipper Teeth */}
                <div
                  aria-hidden="true"
                  className="intro-art-curtain pointer-events-none absolute inset-0 z-10 bg-[#000000]"
                />

                {/* Electric-Blue Ignition Guide Hairline */}
                <div
                  aria-hidden="true"
                  className="intro-blue-beam pointer-events-none absolute left-0 right-0 top-1/2 z-20 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#1446D8] via-[#3B82F6] to-[#93C5FD]"
                />

                {/* Clipper Carriage — Blade Edge Aligned to xPercent: 0->100 Curtain Edge */}
                <div
                  aria-hidden="true"
                  className="intro-clipper-carriage pointer-events-none absolute inset-y-0 left-0 right-0 z-30 flex items-center"
                >
                  <div className="-ml-[118px] sm:-ml-[150px] w-[124px] sm:w-[156px]">
                    <IllustratedClipperSvg
                      activeBlade={isTabVisible}
                      className="w-full h-auto drop-shadow-[0_4px_18px_rgba(37,99,235,0.4)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Wordmark & Slogan Stage (Matches HeroArrival Typography Coordinates) */}
            <div className="order-2 lg:order-1 lg:col-span-6 text-center lg:text-left">
              <div className="intro-crown inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#B9B9C4]">
                <CrownMarkIcon className="h-4 w-6 text-[#E11D2E]" />
                <span>Independent Barber · {businessConfig.location.displayShort}</span>
              </div>

              {/* Ink-Brush Masked Wordmark */}
              <div className="relative mt-2.5 inline-block overflow-hidden">
                <p className="font-display text-[28px] sm:text-[34px] font-extrabold italic leading-none tracking-[0.05em] text-[#F7F5F0]">
                  ELIAS <span className="text-[#E11D2E]">BLENDS</span>
                </p>
                <div
                  aria-hidden="true"
                  className="intro-wordmark-curtain pointer-events-none absolute inset-0 bg-[#000000]"
                />
                <div
                  aria-hidden="true"
                  className="intro-brush-lead pointer-events-none absolute inset-y-0 left-0 right-0"
                >
                  <span className="block h-full w-[5px] bg-[#E11D2E]" />
                </div>
              </div>

              {/* Hero-Matched Slogan Lockup */}
              <div className="mt-2">
                <p className="intro-slogan-top font-display text-[56px] sm:text-[74px] lg:text-[90px] font-extrabold italic uppercase leading-[0.9] tracking-[0.01em] text-[#F7F5F0]">
                  {businessConfig.sloganFirstPart}
                </p>
                <p className="intro-slogan-bottom font-graffiti mt-1 text-[44px] sm:text-[62px] lg:text-[72px] leading-[1.02] tracking-[0.02em] text-[#E11D2E]">
                  {businessConfig.sloganSecondPart}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transition 01 — Barber Pole Portal Diagonal Opposing Blades */}
      <div
        aria-hidden="true"
        className="intro-portal-wrap pointer-events-none absolute inset-0 z-30 overflow-hidden"
      >
        <div className="intro-portal-blade-a absolute -inset-y-32 -left-[22%] w-[78%] -skew-x-12 overflow-hidden border-r-4 border-[#F7F5F0] bg-[#060608]">
          <div className="h-full w-[calc(100%+96px)] eb-barber-stripe-track" />
        </div>
        <div className="intro-portal-blade-b absolute -inset-y-32 -right-[22%] w-[78%] -skew-x-12 overflow-hidden border-l-4 border-[#F7F5F0] bg-[#060608]">
          <div className="h-full w-[calc(100%+96px)] eb-barber-stripe-track" />
        </div>
      </div>
    </div>
  );
}

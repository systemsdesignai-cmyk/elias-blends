import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useMotionEnvironment } from '../../hooks/useMotionEnvironment';
import {
  IllustratedBarberChairSvg,
  IllustratedClipperSvg,
  IllustratedStraightRazorSvg,
} from './CartoonAssets';
import {
  ensureGsapConfigured,
  isAlreadyScrolledPast,
  STUDIO_EASE,
} from './gsapConfig';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface TransitionSectionProps {
  id: string;
  ariaLabel: string;
  className?: string;
  children: ReactNode;
}

/**
 * TRANSITION 02 — CLIPPER REVEAL (Haircut Portfolio)
 * GPU-composited curtain (scaleX: 1 -> 0) synchronized tightly behind the
 * custom illustrated clipper teeth, releasing restrained stylized trim ticks.
 */
export function ClipperRevealSection({
  id,
  ariaLabel,
  className = '',
  children,
}: TransitionSectionProps) {
  const { prefersReducedMotion, isLowPowerDevice, isTabVisible } = useMotionEnvironment();
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    ensureGsapConfigured();

    const section = sectionRef.current;
    if (isAlreadyScrolledPast(section)) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          once: true,
          fastScrollEnd: true,
          onLeave: () => tl.progress(1),
          onEnterBack: () => tl.progress(1),
        },
      });

      gsap.set('.eb-clipper-curtain', {
        scaleX: 1,
        transformOrigin: 'right center',
        autoAlpha: 1,
      });
      gsap.set('.eb-clipper-carriage', { xPercent: 0, rotate: -4, autoAlpha: 0 });
      gsap.set('.eb-clipper-body', { opacity: 0.45, y: 10 });
      gsap.set('.eb-hair-tick', { autoAlpha: 0, y: 0, x: 0, rotate: 0 });

      tl.to('.eb-clipper-carriage', { autoAlpha: 1, rotate: 0, duration: 0.12, ease: 'power2.out' }, 0)
        .to(
          '.eb-clipper-carriage',
          { xPercent: 100, duration: 0.74, ease: STUDIO_EASE.glideInOut },
          0.05
        )
        .to(
          '.eb-clipper-curtain',
          { scaleX: 0, duration: 0.74, ease: STUDIO_EASE.glideInOut },
          0.05
        )
        .to(
          '.eb-clipper-body',
          { opacity: 1, y: 0, duration: 0.58, ease: STUDIO_EASE.snappyOut },
          0.14
        )
        .to(
          '.eb-clipper-carriage',
          { xPercent: 114, rotate: 4, autoAlpha: 0, duration: 0.15, ease: 'power2.in' },
          0.75
        )
        .set('.eb-clipper-curtain', { autoAlpha: 0 });

      tl.to(
        '.eb-hair-tick',
        {
          autoAlpha: 0.8,
          y: (i: number) => 20 + (i % 3) * 10,
          x: (i: number) => (i % 2 === 0 ? 9 : -7),
          rotate: (i: number) => (i % 2 === 0 ? 34 : -38),
          stagger: 0.05,
          duration: 0.42,
          ease: 'power2.in',
        },
        0.14
      ).to('.eb-hair-tick', { autoAlpha: 0, duration: 0.18, stagger: 0.03 }, 0.52);
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, isLowPowerDevice]);

  const tickCount = isLowPowerDevice ? 4 : 7;

  return (
    <section
      ref={sectionRef}
      id={id}
      data-transition="clipper-reveal"
      aria-label={ariaLabel}
      className={`relative scroll-mt-20 overflow-x-clip ${className}`}
    >
      {!prefersReducedMotion && (
        <>
          <div
            aria-hidden="true"
            className="eb-clipper-curtain pointer-events-none absolute inset-0 z-20 bg-[#060608] opacity-0 invisible"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-0 right-0 z-30 h-20 overflow-hidden"
          >
            <div className="eb-clipper-carriage relative h-full w-full opacity-0 invisible">
              <div className="absolute top-1 -left-[110px] sm:-left-[132px] w-[112px] sm:w-[134px]">
                <IllustratedClipperSvg activeBlade={isTabVisible} className="w-full h-auto" />
              </div>
            </div>

            <div className="absolute inset-x-10 top-5 flex justify-between">
              {Array.from({ length: tickCount }).map((_, idx) => (
                <span
                  key={idx}
                  className="eb-hair-tick inline-block h-[6px] w-[2px] rounded-full bg-[#C2C2CE] opacity-0 invisible"
                />
              ))}
            </div>
          </div>
        </>
      )}

      <div className="eb-clipper-body relative z-10">{children}</div>
    </section>
  );
}

/**
 * TRANSITION 03 — GRAFFITI TAKEOVER (First-Time Client Offer)
 * Motivated royal-blue & electric-red ink slashes sweep in via GPU transforms,
 * unveiling "FIRST TIME GETTING BLENDED?", popping "25% OFF", and cleanly striking
 * $20 -> $15 while keeping the final offer price crisp and readable.
 */
export function GraffitiTakeoverSection({
  id,
  ariaLabel,
  className = '',
  children,
}: TransitionSectionProps) {
  const { prefersReducedMotion } = useMotionEnvironment();
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    ensureGsapConfigured();

    const section = sectionRef.current;
    if (isAlreadyScrolledPast(section)) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          once: true,
          fastScrollEnd: true,
          onLeave: () => tl.progress(1),
          onEnterBack: () => tl.progress(1),
        },
      });

      gsap.set('.eb-graffiti-stroke-blue', { xPercent: -14, opacity: 0 });
      gsap.set('.eb-graffiti-stroke-red', { xPercent: -20, opacity: 0 });
      gsap.set('.eb-graffiti-headline', { y: 16, opacity: 0 });
      gsap.set('.eb-graffiti-badge', { scale: 0.92, rotate: -4, opacity: 0 });
      gsap.set('.eb-price-strike', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('.eb-price-new', { y: 10, scale: 0.95, opacity: 0 });

      tl.to(
        '.eb-graffiti-stroke-blue',
        { xPercent: 0, opacity: 1, duration: 0.48, ease: STUDIO_EASE.snappyOut },
        0
      )
        .to(
          '.eb-graffiti-stroke-red',
          { xPercent: 0, opacity: 1, duration: 0.44, ease: STUDIO_EASE.snappyOut },
          0.07
        )
        .to(
          '.eb-graffiti-headline',
          { y: 0, opacity: 1, duration: 0.4, ease: STUDIO_EASE.snappyOut },
          0.12
        )
        .to(
          '.eb-graffiti-badge',
          { scale: 1, rotate: -2, opacity: 1, duration: 0.42, ease: STUDIO_EASE.weightedSettle },
          0.2
        )
        .to(
          '.eb-price-strike',
          { scaleX: 1, duration: 0.26, ease: STUDIO_EASE.glideInOut },
          0.38
        )
        .to(
          '.eb-price-new',
          { y: 0, scale: 1, opacity: 1, duration: 0.34, ease: STUDIO_EASE.snappyOut },
          0.46
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-transition="graffiti-takeover"
      aria-label={ariaLabel}
      className={`relative scroll-mt-20 overflow-hidden ${className}`}
    >
      {children}
    </section>
  );
}

/**
 * TRANSITION 04 — RAZOR SLICE (Pricing & Service Menu)
 * Illustrated straight razor carriage sweeps 1:1 along the diagonal chrome guide beam,
 * cleanly parting two lightweight GPU ink ribbons as pricing rises into focus.
 */
export function RazorSliceSection({
  id,
  ariaLabel,
  className = '',
  children,
}: TransitionSectionProps) {
  const { prefersReducedMotion } = useMotionEnvironment();
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    ensureGsapConfigured();

    const section = sectionRef.current;
    if (isAlreadyScrolledPast(section)) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          once: true,
          fastScrollEnd: true,
          onLeave: () => tl.progress(1),
          onEnterBack: () => tl.progress(1),
        },
      });

      gsap.set('.eb-razor-carriage', { xPercent: 0, rotate: -6, autoAlpha: 0 });
      gsap.set('.eb-razor-line', { scaleX: 0, transformOrigin: 'left center', autoAlpha: 0 });
      gsap.set('.eb-razor-ribbon-top', { yPercent: 0, autoAlpha: 0.9 });
      gsap.set('.eb-razor-ribbon-bottom', { yPercent: 0, autoAlpha: 0.9 });
      gsap.set('.eb-razor-reveal-body', { opacity: 0.38, y: 16 });

      // Synchronized razor blade sweep leading the gleaming slice beam 1:1
      tl.to('.eb-razor-carriage', { autoAlpha: 1, rotate: -2, duration: 0.1, ease: 'power2.out' }, 0)
        .to(
          '.eb-razor-line',
          { autoAlpha: 1, scaleX: 1, duration: 0.44, ease: STUDIO_EASE.glideInOut },
          0.03
        )
        .to(
          '.eb-razor-carriage',
          { xPercent: 100, duration: 0.44, ease: STUDIO_EASE.glideInOut },
          0.03
        )
        .to(
          '.eb-razor-ribbon-top',
          { yPercent: -120, autoAlpha: 0, duration: 0.44, ease: STUDIO_EASE.snappyOut },
          0.25
        )
        .to(
          '.eb-razor-ribbon-bottom',
          { yPercent: 120, autoAlpha: 0, duration: 0.44, ease: STUDIO_EASE.snappyOut },
          0.25
        )
        .to(
          '.eb-razor-reveal-body',
          { opacity: 1, y: 0, duration: 0.46, ease: STUDIO_EASE.snappyOut },
          0.27
        )
        .to(
          ['.eb-razor-carriage', '.eb-razor-line'],
          { autoAlpha: 0, duration: 0.18, ease: 'power2.out' },
          0.46
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-transition="razor-slice"
      aria-label={ariaLabel}
      className={`relative scroll-mt-20 overflow-hidden ${className}`}
    >
      {!prefersReducedMotion && (
        <>
          <div
            aria-hidden="true"
            className="eb-razor-ribbon-top pointer-events-none absolute inset-x-0 top-0 z-20 h-44 bg-[#07070C] opacity-0 invisible"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 42%, 0 92%)' }}
          />
          <div
            aria-hidden="true"
            className="eb-razor-ribbon-bottom pointer-events-none absolute inset-x-0 top-0 z-20 h-44 bg-[#0B0B13] opacity-0 invisible"
            style={{ clipPath: 'polygon(0 92%, 100% 42%, 100% 100%, 0 100%)' }}
          />

          {/* Diagonal Metallic Slice Line + Synchronized Straight Razor Carriage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-14 z-30 h-20 -rotate-2"
          >
            <div className="eb-razor-line h-[2px] w-full bg-gradient-to-r from-[#1446D8] via-[#F7F5F0] to-[#E11D2E] opacity-0 invisible" />
            <div className="eb-razor-carriage relative h-full w-full opacity-0 invisible">
              <div className="absolute -top-7 -left-[132px] sm:-left-[162px] w-[132px] sm:w-[162px]">
                <IllustratedStraightRazorSvg className="w-full h-auto" />
              </div>
            </div>
          </div>
        </>
      )}

      <div className="eb-razor-reveal-body relative z-10">{children}</div>
    </section>
  );
}

/**
 * TRANSITION 05 — PERFECT FADE (The Blended Club / Reviews)
 * Soft, unhurried tonal blend inspired by a gradual fade haircut—contrasting gently
 * with the mechanical precision of Clipper Reveal and Razor Slice.
 */
export function PerfectFadeSection({
  id,
  ariaLabel,
  className = '',
  children,
}: TransitionSectionProps) {
  const { prefersReducedMotion } = useMotionEnvironment();
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    ensureGsapConfigured();

    const section = sectionRef.current;
    if (isAlreadyScrolledPast(section)) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          once: true,
          fastScrollEnd: true,
          onLeave: () => tl.progress(1),
          onEnterBack: () => tl.progress(1),
        },
      });

      gsap.set('.eb-fade-halftone-veil', { autoAlpha: 0.88, yPercent: 0 });
      gsap.set('.eb-fade-body', { opacity: 0.3, y: 14 });

      tl.to('.eb-fade-halftone-veil', {
        autoAlpha: 0,
        yPercent: -14,
        duration: 0.84,
        ease: STUDIO_EASE.softFade,
      }).to(
        '.eb-fade-body',
        { opacity: 1, y: 0, duration: 0.72, ease: STUDIO_EASE.softFade },
        0.1
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-transition="perfect-fade"
      aria-label={ariaLabel}
      className={`relative scroll-mt-20 overflow-hidden ${className}`}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="eb-fade-halftone-veil pointer-events-none absolute inset-0 z-20 eb-halftone-dense opacity-0 invisible"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,6,8,0.94) 0%, rgba(12,12,18,0.6) 55%, rgba(6,6,8,0) 100%)',
          }}
        />
      )}
      <div className="eb-fade-body relative z-10">{children}</div>
    </section>
  );
}

/**
 * TRANSITION 06 — TAKE A SEAT (Booking Section)
 * Anchors the cartoon barber chair hydraulic base while its upper seat assembly
 * swivels naturally into position, motivating "YOUR NEXT LOOK STARTS HERE."
 */
export function TakeASeatStage({ className = '' }: { className?: string }) {
  const { prefersReducedMotion } = useMotionEnvironment();
  const stageRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion || !stageRef.current) return;
    ensureGsapConfigured();

    const stage = stageRef.current;
    if (isAlreadyScrolledPast(stage)) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: stage,
          start: 'top 88%',
          once: true,
          fastScrollEnd: true,
          onLeave: () => tl.progress(1),
          onEnterBack: () => tl.progress(1),
        },
      });

      gsap.set('.eb-chair-visual', { y: 16, opacity: 0 });
      gsap.set('.eb-chair-swivel-group', { rotate: -7 });
      gsap.set('.eb-chair-statement', { x: -10, opacity: 0 });

      tl.to(
        '.eb-chair-visual',
        { y: 0, opacity: 1, duration: 0.52, ease: STUDIO_EASE.snappyOut },
        0
      )
        .to(
          '.eb-chair-swivel-group',
          { rotate: 0, duration: 0.62, ease: STUDIO_EASE.weightedSettle },
          0.07
        )
        .to(
          '.eb-chair-statement',
          { x: 0, opacity: 1, duration: 0.44, ease: STUDIO_EASE.snappyOut },
          0.18
        );
    }, stageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={stageRef}
      className={`flex flex-col sm:flex-row items-center gap-6 sm:gap-8 ${className}`}
    >
      <div className="eb-chair-visual shrink-0 w-[132px] sm:w-[154px]">
        <IllustratedBarberChairSvg className="w-full h-auto" />
      </div>
      <div className="eb-chair-statement text-center sm:text-left">
        <p className="font-display text-[14px] font-bold uppercase tracking-[0.14em] text-[#E11D2E]">
          Take a Seat
        </p>
        <h2 className="font-graffiti mt-1.5 text-[32px] sm:text-[44px] lg:text-[50px] leading-[1.04] text-[#F7F5F0] text-balance">
          YOUR NEXT LOOK STARTS HERE.
        </h2>
        <p className="mt-3 max-w-[560px] text-[15px] sm:text-[16px] leading-relaxed text-[#C2C2CE]">
          Three fast steps: pick your cut, choose your preferred day and time, and message Elias directly on WhatsApp or Instagram.
        </p>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { brandAssets } from '../../config/assets';
import { businessConfig } from '../../config/business';
import { useMotionEnvironment } from '../../hooks/useMotionEnvironment';
import { IllustratedBarberPoleSvg } from '../motion/CartoonAssets';
import { ensureGsapConfigured } from '../motion/gsapConfig';
import {
  ArrowRightIcon,
  BoltIcon,
  CrownMarkIcon,
  DiamondSparkIcon,
  HomeChairIcon,
  MapPinIcon,
  MessageBubbleIcon,
  PlayOutlineIcon,
  ScissorsIcon,
} from '../ui/Icons';

interface HeroArrivalProps {
  onBookCut: () => void;
  onViewCuts: () => void;
}

const craftPillars = [
  { id: 'fades', label: 'Clean Fades', mobileLabel: 'Cuts', Icon: ScissorsIcon, showOnMobile: true },
  { id: 'blends', label: 'Sharp Blends', mobileLabel: 'Blends', Icon: DiamondSparkIcon, showOnMobile: true },
  { id: 'hair-types', label: 'All Hair Types', mobileLabel: 'All Hair', Icon: BoltIcon, showOnMobile: false },
  { id: 'house-calls', label: 'House Calls', mobileLabel: 'House Calls', Icon: HomeChairIcon, showOnMobile: true },
  { id: 'direct', label: 'Direct Booking', mobileLabel: 'Direct DM', Icon: MessageBubbleIcon, showOnMobile: false },
];

export function HeroArrival({ onBookCut, onViewCuts }: HeroArrivalProps) {
  const { prefersReducedMotion, isTabVisible, isLowPowerDevice } = useMotionEnvironment();
  const [logoError, setLogoError] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const artworkParallaxRef = useRef<HTMLDivElement>(null);
  const backdropParallaxRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Desktop-only subtle layered hero parallax via gsap.matchMedia (zero mobile touch scroll overhead)
  useEffect(() => {
    if (prefersReducedMotion || isLowPowerDevice || !sectionRef.current) return;
    ensureGsapConfigured();

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      if (artworkParallaxRef.current) {
        gsap.to(artworkParallaxRef.current, {
          y: -24,
          force3D: true,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.35,
          },
        });
      }

      if (backdropParallaxRef.current) {
        gsap.to(backdropParallaxRef.current, {
          y: 30,
          force3D: true,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.35,
          },
        });
      }
    });

    return () => mm.revert();
  }, [prefersReducedMotion, isLowPowerDevice]);

  const ambientPaused = prefersReducedMotion || !isTabVisible || !isInView;

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Elias Blends — Blend In. Stand Out."
      className="relative scroll-mt-20 overflow-hidden bg-[#000000]"
    >
      {/* Subtle Controlled Halftone Grain with Gentle Ambient Drift */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-4 eb-halftone opacity-75 ${
          isLowPowerDevice ? '' : 'eb-halftone-ambient'
        } ${ambientPaused ? 'eb-anim-paused' : ''}`}
      />

      {/* Comic Streetwear Ink Slashes */}
      <svg
        ref={backdropParallaxRef}
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M-40 145 L165 88 L95 245 L215 220 L-40 390 Z"
          fill="#E11D2E"
          fillOpacity="0.26"
        />
        <path
          d="M1140 20 L1490 -30 L1490 430 L1185 520 L1305 260 Z"
          fill="#1446D8"
          fillOpacity="0.34"
        />
        <path
          d="M1010 530 L1480 430 L1480 570 L1080 635 Z"
          fill="#E11D2E"
          fillOpacity="0.24"
        />
      </svg>

      {/* Main Hero Composition */}
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 pt-6 pb-10 md:pt-10 md:pb-14 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Natural, Unboxed Hero Logo Artwork Integration */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative flex items-center justify-center">
            {/* Subtle Rotating Cartoon Barber Pole Accent (Desktop Only, Auto-Pauses Offscreen) */}
            <IllustratedBarberPoleSvg
              paused={ambientPaused}
              className="pointer-events-none hidden xl:block absolute -right-4 top-1/2 -translate-y-1/2 h-[195px] w-auto opacity-85"
            />

            <div
              ref={artworkParallaxRef}
              className="relative w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[560px]"
            >
              {!logoError ? (
                <img
                  src={brandAssets.approvedLogoWithSlogan.src}
                  alt={brandAssets.approvedLogoWithSlogan.alt}
                  width={brandAssets.approvedLogoWithSlogan.width}
                  height={brandAssets.approvedLogoWithSlogan.height}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  onError={() => setLogoError(true)}
                  className="relative z-10 w-full h-auto object-contain eb-logo-seamless mix-blend-lighten"
                />
              ) : (
                <div className="relative z-10 flex aspect-square w-full flex-col items-center justify-center p-8 text-center">
                  <CrownMarkIcon className="h-12 w-12 text-[#E11D2E]" />
                  <p className="font-display mt-4 text-[48px] font-extrabold italic leading-none text-[#F7F5F0]">
                    ELIAS BLENDS
                  </p>
                  <p className="font-graffiti mt-2 text-[20px] text-[#E11D2E]">
                    {businessConfig.slogan}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Left Editorial Typographic Column */}
          <div className="order-2 lg:order-1 lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#B9B9C4]">
              <CrownMarkIcon className="h-4 w-6 text-[#E11D2E]" />
              <span>Independent Barber · {businessConfig.location.displayShort}</span>
            </div>

            <h1 className="mt-3.5 text-balance">
              <span className="block font-display text-[56px] sm:text-[74px] lg:text-[90px] font-extrabold italic uppercase leading-[0.9] tracking-[0.01em] text-[#F7F5F0]">
                {businessConfig.sloganFirstPart}
              </span>
              <span className="block font-graffiti mt-1 text-[44px] sm:text-[62px] lg:text-[72px] leading-[1.02] tracking-[0.02em] text-[#E11D2E]">
                {businessConfig.sloganSecondPart}
              </span>
            </h1>

            <p className="mt-5 mx-auto lg:mx-0 max-w-[460px] text-[16px] sm:text-[18px] leading-[1.6] text-[#D8D8E0]">
              {businessConfig.heroSupportingCopy}
            </p>

            {/* Location & Confirmed Base Rate */}
            <div className="mt-4 inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 text-[15px] font-semibold text-[#F7F5F0]">
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="h-[18px] w-[18px] text-[#E11D2E] shrink-0" />
                <span>{businessConfig.location.displayFull}</span>
              </span>
              <span aria-hidden="true" className="text-[#565666]">·</span>
              <span className="text-[#C2C2CE] font-medium tabular-nums">
                Standard Cut $20 · First Cut $15
              </span>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={onBookCut}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#E11D2E] px-7 py-3 text-[15px] font-bold tracking-[0.02em] text-[#F7F5F0] whitespace-nowrap transition-transform duration-150 hover:bg-[#C51424] active:scale-[0.97] cursor-pointer"
              >
                <span>Book Your Cut</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onViewCuts}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border-[1.5px] border-[#F7F5F0]/80 bg-transparent px-7 py-3 text-[15px] font-semibold tracking-[0.02em] text-[#F7F5F0] whitespace-nowrap transition-all duration-150 hover:border-[#F7F5F0] hover:bg-[#F7F5F0]/10 active:scale-[0.97] cursor-pointer"
              >
                <span>View My Cuts</span>
                <PlayOutlineIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Craft & Service Pillar Strip */}
      <div className="relative border-y border-[#22222E] bg-[#08080C]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="hidden md:grid grid-cols-5 divide-x divide-[#1E1E28]">
            {craftPillars.map(({ id, label, Icon }) => (
              <div
                key={id}
                className="flex flex-col items-center justify-center gap-2 py-5 px-3 text-center"
              >
                <Icon className="h-5 w-5 text-[#F7F5F0]" />
                <span className="text-[13px] font-semibold tracking-[0.02em] text-[#D8D8E0]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="grid md:hidden grid-cols-3 divide-x divide-[#1E1E28]">
            {craftPillars
              .filter((p) => p.showOnMobile)
              .map(({ id, mobileLabel, Icon }) => (
                <div
                  key={id}
                  className="flex flex-col items-center justify-center gap-1.5 py-4 px-2 text-center"
                >
                  <Icon className="h-[18px] w-[18px] text-[#F7F5F0]" />
                  <span className="text-[12px] font-semibold text-[#D8D8E0]">
                    {mobileLabel}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

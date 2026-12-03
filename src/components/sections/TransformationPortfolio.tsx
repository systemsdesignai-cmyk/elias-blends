import { useEffect, useRef, useState } from 'react';
import { businessConfig } from '../../config/business';
import {
  portfolioCategoryTabs,
  portfolioRepository,
} from '../../data/portfolioRepository';
import type { PortfolioCategoryId, PortfolioMediaRecord } from '../../data/types';
import { ClipperRevealSection } from '../motion/SignatureTransitions';
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  CompareArrowsIcon,
  InstagramIcon,
  PlayOutlineIcon,
  ScissorsIcon,
} from '../ui/Icons';

interface TransformationPortfolioProps {
  onBookCut: () => void;
}

const cutSpecialties = [
  {
    title: 'Clean Fades',
    detail: 'Skin, mid, and drop fades blended smoothly from temple to crown.',
  },
  {
    title: 'Crisp Tapers',
    detail: 'Low and blowout tapers keeping natural length with sharp neck and hairline edges.',
  },
  {
    title: 'Natural Curls & Texture',
    detail: 'Balanced shape-ups and blends tailored cleanly to your natural curl pattern.',
  },
];

export function TransformationPortfolio({ onBookCut }: TransformationPortfolioProps) {
  const publishedItems = portfolioRepository.getPublishedItems();
  const hasAuthenticMedia = publishedItems.length > 0;

  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [comparePosition, setComparePosition] = useState<number>(50);
  const railRef = useRef<HTMLDivElement>(null);

  const filteredItems = portfolioRepository.filterItems(publishedItems, activeCategory);
  const activeLightboxItem: PortfolioMediaRecord | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight' && filteredItems.length > 0) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft' && filteredItems.length > 0) {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const scrollRail = (direction: 'prev' | 'next') => {
    if (!railRef.current) return;
    const distance = Math.max(270, railRef.current.clientWidth * 0.78);
    railRef.current.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <ClipperRevealSection
      id="cuts"
      ariaLabel="The Transformation — Elias Blends Haircut Portfolio"
      className="bg-[#060608] py-16 md:py-24 border-b border-[#20202A]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#9898A8]">
              Recent Work · Fades · Tapers · Natural Curls
            </p>
            <h2 className="font-graffiti mt-2 text-[34px] sm:text-[46px] leading-[1.06] text-[#F7F5F0]">
              THE TRANSFORMATION
            </h2>
          </div>

          {hasAuthenticMedia && (
            <div
              role="tablist"
              aria-label="Filter haircuts by category"
              className="flex items-center gap-2 overflow-x-auto pb-1 eb-no-scrollbar"
            >
              {portfolioCategoryTabs.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveCategory(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-[13px] font-bold tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#E11D2E] text-[#F7F5F0]'
                        : 'border border-[#2C2C3A] bg-[#0F0F16] text-[#C2C2CE] hover:border-[#4A4A5E] hover:text-[#F7F5F0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Branded Instagram Portfolio Invitation (Customer-Facing Production State When Authentic Web Media Is Unavailable) */}
        {!hasAuthenticMedia ? (
          <div className="mt-8">
            <div className="relative overflow-hidden border border-[#262634] bg-[#0C0C12]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 eb-halftone opacity-65" />
              <svg
                aria-hidden="true"
                viewBox="0 0 1200 280"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path d="M900 0 L1200 0 L1200 280 L800 280 Z" fill="#1446D8" fillOpacity="0.18" />
                <path d="M1030 0 L1200 0 L1200 185 L955 280 Z" fill="#E11D2E" fillOpacity="0.22" />
              </svg>

              <div className="relative z-10 p-6 sm:p-9">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-[650px]">
                    <div className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#E11D2E]">
                      <ScissorsIcon className="h-4 w-4" />
                      <span>Real Cuts Only · Zero Stock Photos</span>
                    </div>
                    <h3 className="font-display mt-2 text-[32px] sm:text-[40px] font-extrabold italic leading-[1.02] text-[#F7F5F0]">
                      SEE ELIAS&apos;S LATEST CUTS ON {businessConfig.contact.instagramHandle.toUpperCase()}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#C2C2CE]">
                      Every haircut Elias showcases is genuine client work from Wheaton, Maryland. Browse fresh fades, crisp tapers, and clean blends directly on Instagram, or step straight into the chair.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                    <a
                      href={businessConfig.contact.instagramProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#E11D2E] px-6 py-3 text-[14px] font-bold text-[#F7F5F0] whitespace-nowrap transition-transform duration-150 hover:bg-[#C51424] active:scale-[0.97]"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      <span>View {businessConfig.contact.instagramHandle}</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={onBookCut}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#343446] bg-[#12121B] px-5 py-2 text-[13px] font-semibold text-[#F7F5F0] whitespace-nowrap transition-colors hover:border-[#F7F5F0] cursor-pointer"
                    >
                      Request Your Style
                    </button>
                  </div>
                </div>

                {/* Unboxed Editorial Specialties Strip (Clean Mental Simulation Without Generic Cards) */}
                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#222230] pt-6 md:grid-cols-3">
                  {cutSpecialties.map((specialty) => (
                    <div key={specialty.title}>
                      <p className="font-display text-[20px] font-extrabold italic tracking-[0.02em] text-[#F7F5F0]">
                        {specialty.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#A8A8B6]">
                        {specialty.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Authentic Client Media Gallery (Activates Automatically When Consented Media Is Published) */
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between md:hidden">
              <span className="text-[12px] font-medium text-[#9898A8]">
                Swipe or tap any cut to inspect
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail('prev')}
                  aria-label="Scroll gallery left"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2C2C3A] bg-[#101016] text-[#F7F5F0] hover:border-[#E11D2E] cursor-pointer"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail('next')}
                  aria-label="Scroll gallery right"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2C2C3A] bg-[#101016] text-[#F7F5F0] hover:border-[#E11D2E] cursor-pointer"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={railRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 eb-no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
            >
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setComparePosition(50);
                    setLightboxIndex(idx);
                  }}
                  className="group relative flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden border border-[#262634] bg-[#0D0D14] text-left transition-colors duration-150 hover:border-[#E11D2E] md:w-auto md:max-w-none cursor-pointer"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#09090F]">
                    {item.mediaUrl && item.mediaKind === 'video' ? (
                      <>
                        <video
                          src={item.mediaUrl}
                          poster={item.posterUrl ?? undefined}
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#060608]/80 text-[#F7F5F0] border border-[#F7F5F0]/40">
                          <PlayOutlineIcon className="h-4 w-4" />
                        </span>
                      </>
                    ) : item.mediaUrl ? (
                      <img
                        src={item.mediaUrl}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : null}
                  </div>

                  <div className="border-t border-[#20202C] bg-[#0F0F17] p-4">
                    <p className="text-[12px] font-semibold text-[#9898A8]">
                      {item.featured ? 'Featured · ' : ''}
                      {item.categoryLabel}
                    </p>
                    <h3 className="font-display mt-0.5 text-[22px] font-bold tracking-[0.02em] text-[#F7F5F0]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#9E9EAB]">
                      {item.cutNotes}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Media Viewer (Photo, Short Video Clip, & Before/After Comparison Slider) */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen viewer: ${activeLightboxItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/94 p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[920px] flex-col overflow-hidden border border-[#2E2E3E] bg-[#0C0C12]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#22222E] px-5 py-4">
              <div className="flex items-center gap-2.5 text-[13px] text-[#9E9EAB]">
                <span className="font-display text-[18px] font-bold text-[#F7F5F0]">
                  {activeLightboxItem.title}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeLightboxItem.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close fullscreen viewer"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#2C2C3A] bg-[#14141D] text-[#F7F5F0] hover:border-[#E11D2E] cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 overflow-y-auto md:grid-cols-12">
              <div className="md:col-span-7 bg-[#060609] p-6 flex items-center justify-center">
                {activeLightboxItem.mediaKind === 'before-after' &&
                activeLightboxItem.beforeMediaUrl &&
                activeLightboxItem.afterMediaUrl ? (
                  <div className="w-full max-w-[380px]">
                    <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#2E2E3E] select-none">
                      <img
                        src={activeLightboxItem.afterMediaUrl}
                        alt={`After cut: ${activeLightboxItem.title}`}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <img
                        src={activeLightboxItem.beforeMediaUrl}
                        alt={`Before cut: ${activeLightboxItem.title}`}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover"
                        style={{ clipPath: `inset(0 ${100 - comparePosition}% 0 0)` }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#F7F5F0]"
                        style={{ left: `${comparePosition}%` }}
                      >
                        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F7F5F0] bg-[#E11D2E] text-[#F7F5F0]">
                          <CompareArrowsIcon className="h-4 w-4" />
                        </div>
                      </div>
                    </div>

                    <label className="mt-4 block">
                      <span className="flex items-center justify-between text-[12px] font-semibold text-[#C2C2CE]">
                        <span>Before</span>
                        <span className="tabular-nums">{comparePosition}%</span>
                        <span>After</span>
                      </span>
                      <input
                        type="range"
                        min={5}
                        max={95}
                        value={comparePosition}
                        onChange={(e) => setComparePosition(Number(e.target.value))}
                        className="mt-2 w-full accent-[#E11D2E] cursor-pointer"
                      />
                    </label>
                  </div>
                ) : activeLightboxItem.mediaKind === 'video' && activeLightboxItem.mediaUrl ? (
                  <video
                    src={activeLightboxItem.mediaUrl}
                    poster={activeLightboxItem.posterUrl ?? undefined}
                    controls
                    playsInline
                    className="aspect-[3/4] w-full max-w-[360px] object-cover border border-[#2E2E3E]"
                  />
                ) : activeLightboxItem.mediaUrl ? (
                  <img
                    src={activeLightboxItem.mediaUrl}
                    alt={activeLightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] w-full max-w-[360px] object-cover border border-[#2E2E3E]"
                  />
                ) : null}
              </div>

              <div className="md:col-span-5 flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#22222E] p-6">
                <div>
                  <p className="font-display text-[14px] font-bold uppercase tracking-[0.1em] text-[#E11D2E]">
                    {activeLightboxItem.featured ? 'Featured · ' : ''}
                    {activeLightboxItem.categoryLabel}
                  </p>
                  <h3 className="font-display mt-1 text-[30px] font-extrabold italic leading-tight text-[#F7F5F0]">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#C2C2CE]">
                    {activeLightboxItem.cutNotes}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#22222E] pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 border border-[#2C2C3A] bg-[#14141D] px-3 text-[13px] font-semibold text-[#F7F5F0] hover:border-[#E11D2E] cursor-pointer"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 border border-[#2C2C3A] bg-[#14141D] px-3 text-[13px] font-semibold text-[#F7F5F0] hover:border-[#E11D2E] cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </ClipperRevealSection>
  );
}

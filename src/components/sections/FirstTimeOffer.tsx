import { firstTimeOffer } from '../../config/services';
import { GraffitiTakeoverSection } from '../motion/SignatureTransitions';
import { ArrowRightIcon, CrownMarkIcon } from '../ui/Icons';

interface FirstTimeOfferProps {
  onClaimFirstCut: () => void;
}

export function FirstTimeOffer({ onClaimFirstCut }: FirstTimeOfferProps) {
  return (
    <GraffitiTakeoverSection
      id="offer"
      ariaLabel="First-time client 25% off offer"
      className="bg-[#08080C] border-b border-[#22222E]"
    >
      {/* Animated Comic Brush & Ink Mask Backdrop (Transition 03 — Graffiti Takeover) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 eb-halftone-blue opacity-55" />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
        className="eb-graffiti-stroke-blue pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M-20 0 L470 0 L225 480 L-20 480 Z"
          fill="#1446D8"
          fillOpacity="0.34"
        />
        <path
          d="M1180 0 L1460 0 L1460 250 L1290 155 Z"
          fill="#1446D8"
          fillOpacity="0.22"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
        className="eb-graffiti-stroke-red pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M-20 230 L215 155 L115 385 L-20 425 Z"
          fill="#E11D2E"
          fillOpacity="0.48"
        />
        <path
          d="M1240 310 L1460 260 L1460 440 L1320 460 Z"
          fill="#E11D2E"
          fillOpacity="0.24"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Street-Poster Offer Composition */}
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#C2C2CE]">
              First-Chair Welcome · Wheaton, MD
            </p>

            <div className="eb-graffiti-headline mt-3 flex items-start gap-3">
              <h2 className="font-graffiti text-[32px] sm:text-[44px] lg:text-[50px] leading-[1.06] tracking-[0.01em] text-[#F7F5F0] text-balance -rotate-1">
                {firstTimeOffer.headline}
              </h2>
              <CrownMarkIcon className="hidden sm:block h-8 w-10 text-[#F7F5F0] shrink-0 mt-1 rotate-6" />
            </div>

            {/* Jagged Electric Red 25% OFF Brush Band */}
            <div className="eb-graffiti-badge mt-5 inline-block -rotate-2">
              <div className="eb-brush-band bg-[#E11D2E] px-7 sm:px-10 py-3 sm:py-4">
                <p className="font-display text-[58px] sm:text-[76px] lg:text-[88px] font-extrabold italic leading-none tracking-[0.02em] text-[#F7F5F0] tabular-nums">
                  {firstTimeOffer.discountLabel}
                </p>
              </div>
            </div>

            {/* Clear $20 -> $15 Price Transition (Static & Crisp Once Revealed) */}
            <div className="mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <div className="flex items-baseline gap-3.5">
                <span className="relative inline-block font-display text-[34px] sm:text-[40px] font-bold text-[#9494A3] tabular-nums">
                  ${firstTimeOffer.originalPrice}
                  <span
                    aria-hidden="true"
                    className="eb-price-strike absolute left-[-4px] right-[-4px] top-1/2 h-[3px] -rotate-6 bg-[#E11D2E]"
                  />
                </span>

                <span className="eb-price-new font-display text-[54px] sm:text-[66px] font-extrabold italic leading-none text-[#F7F5F0] tabular-nums">
                  ${firstTimeOffer.discountedPrice}
                </span>
              </div>

              <p className="text-[15px] sm:text-[16px] font-medium text-[#E2E2EA]">
                Your introduction to Elias&apos;s chair — same precision blend, $5 off your first standard cut.
              </p>
            </div>

            <p className="mt-3 text-[13px] text-[#A4A4B2]">
              {firstTimeOffer.eligibilityNote}
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onClaimFirstCut}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#E11D2E] px-7 py-3 text-[15px] font-bold tracking-[0.02em] text-[#F7F5F0] whitespace-nowrap transition-transform duration-150 hover:bg-[#C51424] active:scale-[0.97] cursor-pointer"
              >
                <span>{firstTimeOffer.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Clean Editorial Price Breakdown (No Repetitive Boxy Chrome) */}
          <div className="lg:col-span-5">
            <div className="border-t-2 border-[#E11D2E] bg-[#0F0F16]/95 px-6 py-7 sm:px-8">
              <div className="flex items-center justify-between border-b border-[#242430] pb-4">
                <div>
                  <p className="font-display text-[24px] font-extrabold italic uppercase tracking-[0.04em] text-[#F7F5F0]">
                    First-Cut Breakdown
                  </p>
                  <p className="text-[13px] text-[#9898A8]">
                    Transparent pricing · No hidden add-ons
                  </p>
                </div>
                <CrownMarkIcon className="h-7 w-9 text-[#E11D2E] shrink-0" />
              </div>

              <dl className="mt-5 space-y-3.5 text-[15px]">
                <div className="flex items-center justify-between">
                  <dt className="text-[#C2C2CE]">Standard Haircut</dt>
                  <dd className="font-display text-[22px] font-bold text-[#F7F5F0] tabular-nums">
                    ${firstTimeOffer.originalPrice}.00
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#E11D2E] font-semibold">
                    First-Time Client ({firstTimeOffer.discountPercent}% Off)
                  </dt>
                  <dd className="font-display text-[22px] font-bold text-[#E11D2E] tabular-nums">
                    -${firstTimeOffer.originalPrice - firstTimeOffer.discountedPrice}.00
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-[#262634] pt-4">
                  <dt className="font-bold text-[#F7F5F0]">First Visit Total</dt>
                  <dd className="font-display text-[38px] font-extrabold italic leading-none text-[#F7F5F0] tabular-nums">
                    ${firstTimeOffer.discountedPrice}.00
                  </dd>
                </div>
              </dl>

              <p className="mt-5 border-t border-[#22222E] pt-4 text-[13px] leading-relaxed text-[#9E9EAB]">
                Applies to your first standard cut only. Repeat standard cuts are $20; house calls are $30 flat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </GraffitiTakeoverSection>
  );
}

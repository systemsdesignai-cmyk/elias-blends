import { useState } from 'react';
import { brandAssets } from '../../config/assets';
import { businessConfig } from '../../config/business';
import { ArrowRightIcon, CrownMarkIcon, InstagramIcon, MapPinIcon } from '../ui/Icons';

interface TheArtBarberProps {
  onBookCut: () => void;
}

export function TheArtBarber({ onBookCut }: TheArtBarberProps) {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="art"
      aria-label="Meet Elias — The Art Behind Elias Blends"
      className="relative scroll-mt-20 overflow-hidden bg-[#09090E] py-16 md:py-24 border-b border-[#20202A]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 eb-halftone opacity-50" />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Authentic Supplied Barber Photograph — Cropped Specifically Around Elias & The Haircut Activity */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden border border-[#2A2A38] bg-[#0D0D14]">
              {/* Crisp Comic Corner Registration Marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 z-10 h-5 w-5 border-t-2 border-l-2 border-[#E11D2E]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 z-10 h-5 w-5 border-b-2 border-r-2 border-[#1446D8]"
              />

              {!photoError ? (
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={brandAssets.authenticBarberPhoto.src}
                    alt={brandAssets.authenticBarberPhoto.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-[42%_34%] scale-[1.12]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-[#12121A] p-8 text-center">
                  <CrownMarkIcon className="h-10 w-10 text-[#E11D2E]" />
                  <p className="font-display mt-3 text-[24px] font-bold text-[#F7F5F0]">
                    Elias at Work
                  </p>
                  <p className="mt-1 text-[13px] text-[#9E9EAB]">
                    Wheaton, Maryland
                  </p>
                </div>
              )}

              {/* Measured Scrim Caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#000000]/92 via-[#000000]/55 to-transparent px-5 pt-12 pb-4">
                <p className="font-display text-[16px] font-bold uppercase tracking-[0.08em] text-[#F7F5F0]">
                  Elias · In the Chair
                </p>
                <p className="text-[12px] text-[#D8D8E0]">
                  {businessConfig.location.displayFull}
                </p>
              </div>
            </div>
          </div>

          {/* Grounded Craftsmanship Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#9898A8]">
              Meet the Barber · {businessConfig.location.displayShort}
            </p>

            <h2 className="mt-2 text-balance">
              <span className="font-graffiti block text-[36px] sm:text-[46px] leading-[1.05] text-[#F7F5F0]">
                THE ART BEHIND THE BLEND
              </span>
            </h2>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.7] text-[#E0E0E8]">
              Elias Blends is an independent barber brand based in{' '}
              <strong className="font-semibold text-[#F7F5F0]">
                {businessConfig.location.displayFull}
              </strong>
              . Every cut is done one-on-one by Elias — focused on clean fades, crisp line work, and taking the time to get your blend sitting sharp before you walk out.
            </p>

            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#B9B9C4]">
              No rushed assembly line, no bloated add-on menu. Just straightforward pricing: $20 for a standard cut ($15 for first-time clients) and $30 for a house call brought directly to your spot.
            </p>

            {/* Unboxed Factual Strip */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-y border-[#22222E] py-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-[14px] font-bold uppercase tracking-[0.08em] text-[#E11D2E]">
                  Craft Focus
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#F7F5F0]">
                  Clean blends &amp; sharp detail
                </p>
              </div>
              <div>
                <p className="font-display text-[14px] font-bold uppercase tracking-[0.08em] text-[#E11D2E]">
                  Service Area
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[14px] font-semibold text-[#F7F5F0]">
                  <MapPinIcon className="h-3.5 w-3.5 text-[#E11D2E] shrink-0" />
                  <span>{businessConfig.location.displayShort}</span>
                </p>
              </div>
              <div>
                <p className="font-display text-[14px] font-bold uppercase tracking-[0.08em] text-[#E11D2E]">
                  Direct Booking
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#F7F5F0]">
                  WhatsApp &amp; Instagram DM
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookCut}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#E11D2E] px-6 py-3 text-[15px] font-bold text-[#F7F5F0] whitespace-nowrap transition-transform duration-150 hover:bg-[#C51424] active:scale-[0.97] cursor-pointer"
              >
                <span>Book With Elias</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>

              <a
                href={businessConfig.contact.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#323242] bg-[#12121B] px-6 py-3 text-[14px] font-semibold text-[#F7F5F0] whitespace-nowrap transition-colors duration-150 hover:border-[#F7F5F0]"
              >
                <InstagramIcon className="h-4 w-4 text-[#E11D2E]" />
                <span>{businessConfig.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

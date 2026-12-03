import { useState } from 'react';
import { brandAssets } from '../../config/assets';
import { businessConfig } from '../../config/business';
import { buildWhatsAppBookingUrl } from '../../utils/booking';
import {
  recommendEliasToFriend,
  shareEliasBlends,
} from '../../utils/share';
import { BarberStripeDivider } from '../ui/BarberStripeDivider';
import {
  InstagramIcon,
  MapPinIcon,
  RepeatIcon,
  ShareIcon,
  WhatsAppIcon,
} from '../ui/Icons';
import { primaryNavItems } from './Navbar';

interface FooterProps {
  onReplayIntro: () => void;
  onBookAgain: () => void;
}

export function Footer({ onReplayIntro, onBookAgain }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [shareNote, setShareNote] = useState<string | null>(null);

  const quickWhatsAppUrl = buildWhatsAppBookingUrl(
    `Hey Elias, I'd like to book a cut with ${businessConfig.brandName}.`
  );

  const handleFooterShare = async (mode: 'share' | 'recommend') => {
    const outcome =
      mode === 'share'
        ? await shareEliasBlends()
        : await recommendEliasToFriend();

    if (outcome === 'copied') {
      setShareNote(
        mode === 'share'
          ? 'Site link copied to clipboard.'
          : 'Friend recommendation copied to clipboard.'
      );
      window.setTimeout(() => setShareNote(null), 2600);
    } else if (outcome === 'shared') {
      setShareNote('Shared cleanly.');
      window.setTimeout(() => setShareNote(null), 2600);
    }
  };

  return (
    <footer className="relative bg-[#050507] border-t border-[#20202A] pb-20 md:pb-10">
      <BarberStripeDivider />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Identity */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3.5">
              <img
                src={brandAssets.compactLogoNoSlogan.src}
                alt={brandAssets.compactLogoNoSlogan.alt}
                width={56}
                height={56}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-14 w-14 object-contain bg-[#000000] eb-logo-seamless"
              />
              <div>
                <p className="font-display text-[28px] font-extrabold italic tracking-[0.03em] text-[#F7F5F0] leading-none">
                  ELIAS <span className="text-[#E11D2E]">BLENDS</span>
                </p>
                <p className="font-graffiti mt-1 text-[14px] tracking-[0.04em] text-[#C2C2CE]">
                  {businessConfig.slogan}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-[14px] text-[#C2C2CE]">
              <MapPinIcon className="h-4 w-4 text-[#E11D2E] shrink-0" />
              <span>
                {businessConfig.location.displayFull}, {businessConfig.location.country}
              </span>
            </div>
          </div>

          {/* Essential Navigation & Quick Repeat */}
          <div className="md:col-span-3">
            <p className="font-display text-[15px] font-bold uppercase tracking-[0.12em] text-[#888898]">
              Navigation
            </p>
            <ul className="mt-3.5 grid grid-cols-2 gap-y-2.5 gap-x-6">
              {primaryNavItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[14px] font-medium text-[#C2C2CE] transition-colors duration-150 hover:text-[#F7F5F0]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onBookAgain}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#E11D2E] transition-colors hover:text-[#FF3D4E] cursor-pointer"
                >
                  <RepeatIcon className="h-3.5 w-3.5" />
                  <span>Book Again</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Booking & Organic Sharing */}
          <div className="md:col-span-5">
            <p className="font-display text-[15px] font-bold uppercase tracking-[0.12em] text-[#888898]">
              Direct Booking &amp; Sharing
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#C2C2CE]">
              Message Elias on WhatsApp or Instagram, or share Elias Blends with a friend.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {quickWhatsAppUrl && (
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#2E2E3E] bg-[#101017] px-3.5 py-2 text-[13px] font-semibold text-[#F7F5F0] transition-colors hover:border-[#E11D2E] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#E11D2E]" />
                  <span>{businessConfig.contact.whatsappDisplay}</span>
                </a>
              )}

              <a
                href={businessConfig.contact.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#2E2E3E] bg-[#101017] px-3.5 py-2 text-[13px] font-semibold text-[#F7F5F0] transition-colors hover:border-[#E11D2E] whitespace-nowrap"
              >
                <InstagramIcon className="h-4 w-4 text-[#E11D2E]" />
                <span>{businessConfig.contact.instagramHandle}</span>
              </a>

              <button
                type="button"
                onClick={() => handleFooterShare('share')}
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#2E2E3E] bg-[#101017] px-3.5 py-2 text-[13px] font-semibold text-[#D8D8E0] transition-colors hover:border-[#F7F5F0] hover:text-[#F7F5F0] whitespace-nowrap cursor-pointer"
              >
                <ShareIcon className="h-3.5 w-3.5 text-[#E11D2E]" />
                <span>Share</span>
              </button>

              <button
                type="button"
                onClick={() => handleFooterShare('recommend')}
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#2E2E3E] bg-[#101017] px-3.5 py-2 text-[13px] font-semibold text-[#D8D8E0] transition-colors hover:border-[#F7F5F0] hover:text-[#F7F5F0] whitespace-nowrap cursor-pointer"
              >
                <span>Recommend to a Friend</span>
              </button>
            </div>

            {shareNote && (
              <p role="status" className="mt-2.5 text-[12px] font-semibold text-[#E11D2E]">
                {shareNote}
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#1D1D26] pt-6 text-[13px] text-[#888898] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {businessConfig.brandName} · Standard $20 · First Cut $15 · House Call $30
          </p>
          <button
            type="button"
            onClick={onReplayIntro}
            className="self-start sm:self-auto text-[12px] font-semibold text-[#B9B9C4] underline decoration-[#3A3A4C] underline-offset-4 hover:text-[#F7F5F0] cursor-pointer"
          >
            Replay Brand Intro
          </button>
        </div>
      </div>
    </footer>
  );
}

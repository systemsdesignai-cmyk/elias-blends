import { useState } from 'react';
import { brandAssets } from '../../config/assets';
import { businessConfig } from '../../config/business';
import {
  CloseIcon,
  HomeChairIcon,
  MenuIcon,
  MessageBubbleIcon,
  ScissorsIcon,
  StarIcon,
} from '../ui/Icons';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const primaryNavItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'cuts', label: 'Cuts', href: '#cuts' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'book', label: 'Book', href: '#book' },
];

interface NavbarProps {
  activeSection: string;
  onNavigateToBooking: () => void;
}

export function Navbar({ activeSection, onNavigateToBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[64px] md:h-[72px] w-full bg-[#060608]/95 backdrop-blur-sm border-b border-[#20202A]">
        <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Compact Brand Logo Lockup */}
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
            aria-label={`${businessConfig.brandName} — Back to top`}
          >
            <img
              src={brandAssets.compactLogoNoSlogan.src}
              alt={brandAssets.compactLogoNoSlogan.alt}
              width={44}
              height={44}
              referrerPolicy="no-referrer"
              className="h-10 w-10 md:h-11 md:w-11 rounded-[6px] object-contain bg-[#000000] transition-transform duration-150 group-hover:scale-105"
            />
            <span className="font-display text-[22px] md:text-[24px] font-extrabold italic tracking-[0.03em] text-[#F7F5F0] leading-none">
              ELIAS <span className="text-[#E11D2E]">BLENDS</span>
            </span>
          </a>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {primaryNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-2 text-[14px] font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#F7F5F0]'
                      : 'text-[#B9B9C4] hover:text-[#F7F5F0]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#E11D2E] transition-transform duration-150 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (Desktop) & Menu Button (Mobile) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onNavigateToBooking}
              className="hidden md:inline-flex items-center justify-center rounded-[8px] bg-[#E11D2E] px-5 py-2.5 text-[14px] font-bold tracking-[0.02em] text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C51424] active:translate-y-[1px] cursor-pointer"
            >
              Book a Cut
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-[8px] border border-[#24242F] bg-[#0D0D12] text-[#F7F5F0] hover:border-[#363646] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-b border-[#24242F] bg-[#0A0A0F] px-4 py-4 shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {primaryNavItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between rounded-[8px] px-3.5 py-3 text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#171720] text-[#F7F5F0]'
                        : 'text-[#B9B9C4] hover:bg-[#12121A] hover:text-[#F7F5F0]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-display text-[12px] uppercase tracking-[0.08em] text-[#E11D2E]">
                        Current
                      </span>
                    )}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToBooking();
                }}
                className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center rounded-[10px] bg-[#E11D2E] px-4 py-3 text-[15px] font-bold text-[#F7F5F0] hover:bg-[#C51424] cursor-pointer"
              >
                Book Your Cut
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Persistent Mobile Bottom Quick-Action Bar (Matches Visual Reference, <= 60px height) */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-[#24242F] bg-[#07070A]/96 backdrop-blur-md"
      >
        <div className="mx-auto grid h-[60px] max-w-[520px] grid-cols-5 items-center px-1">
          <a
            href="#home"
            className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold whitespace-nowrap ${
              activeSection === 'home' ? 'text-[#E11D2E]' : 'text-[#B9B9C4]'
            }`}
          >
            <HomeChairIcon className="h-[18px] w-[18px]" />
            <span>Home</span>
          </a>

          <a
            href="#cuts"
            className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold whitespace-nowrap ${
              activeSection === 'cuts' ? 'text-[#E11D2E]' : 'text-[#B9B9C4]'
            }`}
          >
            <ScissorsIcon className="h-[18px] w-[18px]" />
            <span>Cuts</span>
          </a>

          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={onNavigateToBooking}
              aria-label="Book your cut now"
              className="flex -translate-y-2.5 flex-col items-center justify-center gap-0.5 cursor-pointer"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#060608] bg-[#E11D2E] text-[#F7F5F0] shadow-lg transition-transform duration-150 active:scale-95">
                <ScissorsIcon className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-bold text-[#F7F5F0] leading-none">
                Book
              </span>
            </button>
          </div>

          <a
            href="#reviews"
            className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold whitespace-nowrap ${
              activeSection === 'reviews' ? 'text-[#E11D2E]' : 'text-[#B9B9C4]'
            }`}
          >
            <StarIcon filled={false} className="h-[18px] w-[18px]" />
            <span>Reviews</span>
          </a>

          <a
            href="#pricing"
            className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold whitespace-nowrap ${
              activeSection === 'pricing' ? 'text-[#E11D2E]' : 'text-[#B9B9C4]'
            }`}
          >
            <MessageBubbleIcon className="h-[18px] w-[18px]" />
            <span>Menu</span>
          </a>
        </div>
      </nav>
    </>
  );
}

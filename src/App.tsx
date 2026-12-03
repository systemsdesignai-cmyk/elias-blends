/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CinematicIntro } from './components/motion/CinematicIntro';
import { refreshScrollTriggers } from './components/motion/gsapConfig';
import { BlendedClubReviews } from './components/sections/BlendedClubReviews';
import { FirstTimeOffer } from './components/sections/FirstTimeOffer';
import { HeroArrival } from './components/sections/HeroArrival';
import { ServiceMenu } from './components/sections/ServiceMenu';
import { TakeASeatBooking } from './components/sections/TakeASeatBooking';
import { TheArtBarber } from './components/sections/TheArtBarber';
import { TransformationPortfolio } from './components/sections/TransformationPortfolio';
import { BarberStripeDivider } from './components/ui/BarberStripeDivider';
import type { ServiceId } from './config/services';

const OBSERVED_SECTION_IDS = ['home', 'cuts', 'pricing', 'reviews', 'book'];
const INTRO_SESSION_KEY = 'elias_blends_intro_played_v1';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('standard');
  const [isFirstTimeClient, setIsFirstTimeClient] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('home');

  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return false;
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    refreshScrollTriggers();
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined' || !('fonts' in document)) return;
    let active = true;
    document.fonts.ready.then(() => {
      if (active) refreshScrollTriggers();
    });
    return () => {
      active = false;
    };
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleClaimFirstCut = useCallback(() => {
    setSelectedServiceId('standard');
    setIsFirstTimeClient(true);
    scrollToSection('book');
  }, [scrollToSection]);

  const handleBookAgain = useCallback(() => {
    setSelectedServiceId('standard');
    setIsFirstTimeClient(false);
    scrollToSection('book');
  }, [scrollToSection]);

  const handleBookNow = useCallback(() => {
    scrollToSection('book');
  }, [scrollToSection]);

  const handleViewCuts = useCallback(() => {
    scrollToSection('cuts');
  }, [scrollToSection]);

  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#060608] text-[#F7F5F0]">
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[8px] focus:bg-[#E11D2E] focus:px-4 focus:py-2 focus:text-[14px] focus:font-bold focus:text-[#F7F5F0]"
      >
        Skip to main content
      </a>

      {/* Branded 2.5s Opening Sequence + Transition 01 (Barber Pole Portal) */}
      <CinematicIntro isOpen={showIntro} onComplete={handleIntroComplete} />

      <Navbar
        activeSection={activeSection}
        onNavigateToBooking={handleBookNow}
      />

      <main id="main-content">
        {/* Hero — Seamless Branded Arrival */}
        <HeroArrival onBookCut={handleBookNow} onViewCuts={handleViewCuts} />

        <BarberStripeDivider />

        {/* Transition 03 — Graffiti Takeover: First-Time Client 25% OFF Offer */}
        <FirstTimeOffer onClaimFirstCut={handleClaimFirstCut} />

        {/* Transition 02 — Clipper Reveal: Haircut Portfolio */}
        <TransformationPortfolio onBookCut={handleBookNow} />

        {/* Meet Elias — Authentic Craftsmanship */}
        <TheArtBarber onBookCut={handleBookNow} />

        {/* Transition 04 — Razor Slice: Pricing & Service Menu */}
        <ServiceMenu
          selectedServiceId={selectedServiceId}
          isFirstTimeClient={isFirstTimeClient}
          onSelectService={setSelectedServiceId}
          onToggleFirstTime={setIsFirstTimeClient}
          onProceedToBooking={handleBookNow}
        />

        {/* Transition 05 — Perfect Fade: The Blended Club Reviews */}
        <BlendedClubReviews />

        {/* Transition 06 — Take a Seat: 3-Step Direct Booking */}
        <TakeASeatBooking
          selectedServiceId={selectedServiceId}
          isFirstTimeClient={isFirstTimeClient}
          onSelectService={setSelectedServiceId}
          onToggleFirstTime={setIsFirstTimeClient}
          onBookAgain={handleBookAgain}
        />
      </main>

      <Footer onReplayIntro={handleReplayIntro} onBookAgain={handleBookAgain} />
    </div>
  );
}

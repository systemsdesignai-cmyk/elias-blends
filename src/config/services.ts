export type ServiceId = 'standard' | 'house-call';

export interface ServiceItem {
  id: ServiceId;
  name: string;
  shortName: string;
  basePrice: number;
  eligibleForFirstTimeDiscount: boolean;
  summary: string;
  details: string[];
  locationNote: string;
}

export interface PromotionalOffer {
  id: string;
  headline: string;
  discountPercent: number;
  discountLabel: string;
  eligibleServiceId: ServiceId;
  originalPrice: number;
  discountedPrice: number;
  ctaLabel: string;
  eligibilityNote: string;
}

export const firstTimeOffer: PromotionalOffer = {
  id: 'first-time-25-off',
  headline: 'FIRST TIME GETTING BLENDED?',
  discountPercent: 25,
  discountLabel: '25% OFF',
  eligibleServiceId: 'standard',
  originalPrice: 20,
  discountedPrice: 15,
  ctaLabel: 'Claim Your First Cut',
  eligibilityNote: 'Applies to your first Standard Haircut ($20 → $15). House calls are $30 flat.',
};

export const servicesList: ServiceItem[] = [
  {
    id: 'standard',
    name: 'Standard Haircut',
    shortName: 'Standard Cut',
    basePrice: 20,
    eligibleForFirstTimeDiscount: true,
    summary: 'Precision fade, taper, or blend tailored cleanly to your hair texture and head shape.',
    details: [
      'Clean fade, taper, or scissor blend',
      'Detailed hairline and crisp finish',
      'First-time clients receive 25% off ($15)',
    ],
    locationNote: 'Wheaton, MD · Confirmed via DM',
  },
  {
    id: 'house-call',
    name: 'House Call',
    shortName: 'House Call',
    basePrice: 30,
    eligibleForFirstTimeDiscount: false,
    summary: 'Personal mobile haircut service brought directly to your location in the Wheaton, MD area.',
    details: [
      'Full standard haircut at your home',
      'Convenient private chair setup',
      'Flat $30 rate (first-time discount applies to Standard Haircut only)',
    ],
    locationNote: 'At your location · Wheaton, MD area',
  },
];

export function getServiceById(id: ServiceId): ServiceItem {
  return servicesList.find((s) => s.id === id) ?? servicesList[0];
}

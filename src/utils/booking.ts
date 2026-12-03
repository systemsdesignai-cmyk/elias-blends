import { businessConfig } from '../config/business';
import { firstTimeOffer, getServiceById, type ServiceId } from '../config/services';

export interface BookingDraft {
  serviceId: ServiceId;
  isFirstTimeClient: boolean;
  preferredDate: string;
  preferredTime: string;
  clientName: string;
  haircutStyle: string;
  houseCallArea: string;
}

export interface PriceBreakdown {
  basePrice: number;
  discountApplied: boolean;
  discountAmount: number;
  finalPrice: number;
  pricingNote: string;
}

export function calculateServicePrice(
  serviceId: ServiceId,
  isFirstTimeClient: boolean
): PriceBreakdown {
  const service = getServiceById(serviceId);

  if (service.eligibleForFirstTimeDiscount && isFirstTimeClient) {
    const discountAmount = service.basePrice - firstTimeOffer.discountedPrice;
    return {
      basePrice: service.basePrice,
      discountApplied: true,
      discountAmount,
      finalPrice: firstTimeOffer.discountedPrice,
      pricingNote: 'First-time client 25% off applied ($20 → $15).',
    };
  }

  if (!service.eligibleForFirstTimeDiscount && isFirstTimeClient) {
    return {
      basePrice: service.basePrice,
      discountApplied: false,
      discountAmount: 0,
      finalPrice: service.basePrice,
      pricingNote: 'House calls are $30 flat. The 25% first-time discount applies to Standard Haircuts only.',
    };
  }

  return {
    basePrice: service.basePrice,
    discountApplied: false,
    discountAmount: 0,
    finalPrice: service.basePrice,
    pricingNote:
      service.id === 'standard'
        ? 'Standard haircut rate ($20).'
        : 'Flat house call rate ($30) in the Wheaton, MD area.',
  };
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return 'Flexible';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function buildBookingMessage(draft: BookingDraft): string {
  const service = getServiceById(draft.serviceId);
  const pricing = calculateServicePrice(draft.serviceId, draft.isFirstTimeClient);
  const dateText = formatDisplayDate(draft.preferredDate);
  const timeText = draft.preferredTime.trim() || 'Flexible';

  const lines: string[] = [
    `Hey Elias, I'd like to book a cut with ${businessConfig.brandName}:`,
    `Service: ${service.name} — $${pricing.finalPrice}${pricing.discountApplied ? ' (First-Time 25% Off)' : ''}`,
    `Date: ${dateText}`,
    `Time: ${timeText}`,
  ];

  if (draft.clientName.trim()) {
    lines.push(`Name: ${draft.clientName.trim()}`);
  }

  if (draft.haircutStyle.trim()) {
    lines.push(`Style: ${draft.haircutStyle.trim()}`);
  }

  if (draft.serviceId === 'house-call' && draft.houseCallArea.trim()) {
    lines.push(`House-Call Area: ${draft.houseCallArea.trim()}`);
  }

  return lines.join('\n');
}

export function getValidWhatsAppDigits(rawNumber: string | null | undefined): string | null {
  if (!rawNumber) return null;
  const digits = rawNumber.replace(/[^\d]/g, '');
  if (digits.length < 10 || digits.length > 15) return null;
  return digits;
}

export function isWhatsAppConfigured(): boolean {
  return getValidWhatsAppDigits(businessConfig.contact.whatsappNumber) !== null;
}

export function buildWhatsAppBookingUrl(message: string): string | null {
  const digits = getValidWhatsAppDigits(businessConfig.contact.whatsappNumber);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getInstagramDirectMessageUrl(): string {
  return businessConfig.contact.instagramDmUrl;
}

export function getInstagramProfileUrl(): string {
  return businessConfig.contact.instagramProfileUrl;
}

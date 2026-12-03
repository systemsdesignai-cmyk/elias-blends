import { businessConfig } from '../config/business';

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

export function getCanonicalSiteUrl(): string {
  if (typeof window === 'undefined') return '';
  return `${window.location.origin}${window.location.pathname}`;
}

export function buildSharePayload(): { title: string; text: string; url: string } {
  const url = getCanonicalSiteUrl();
  return {
    title: `${businessConfig.brandName} — ${businessConfig.slogan}`,
    text: `Check out ${businessConfig.brandName} in ${businessConfig.location.displayFull} — clean blends, $20 standard cuts ($15 first cut), and $30 house calls.`,
    url,
  };
}

export function buildRecommendFriendPayload(): {
  title: string;
  text: string;
  url: string;
} {
  const url = getCanonicalSiteUrl();
  return {
    title: `Book a cut with ${businessConfig.brandName}`,
    text: `Looking for a sharp fade or blend in ${businessConfig.location.displayShort}? Check out Elias Blends — $20 standard cuts (first-time clients get 25% off for $15) and $30 house calls. Book directly here:`,
    url,
  };
}

async function copyTextFallback(text: string): Promise<ShareOutcome> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return 'copied';
    } catch {
      return 'failed';
    }
  }
  return 'failed';
}

export async function triggerNativeShareOrCopy(payload: {
  title: string;
  text: string;
  url: string;
}): Promise<ShareOutcome> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: payload.title,
        text: payload.text,
        url: payload.url,
      });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to copy fallback if share sheet fails or is unsupported in iframe
    }
  }

  const fallbackText = payload.url ? `${payload.text} ${payload.url}` : payload.text;
  return copyTextFallback(fallbackText);
}

export async function shareEliasBlends(): Promise<ShareOutcome> {
  return triggerNativeShareOrCopy(buildSharePayload());
}

export async function recommendEliasToFriend(): Promise<ShareOutcome> {
  return triggerNativeShareOrCopy(buildRecommendFriendPayload());
}

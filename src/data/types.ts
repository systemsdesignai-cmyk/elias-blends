import type { ServiceId } from '../config/services';

export type PortfolioCategoryId = 'all' | 'featured' | 'fades' | 'tapers' | 'curls' | 'before-after';

export type PortfolioMediaKind = 'photo' | 'video' | 'before-after';

/**
 * Supabase-ready domain model for portfolio media records.
 * Future table mapping: `portfolio_items`
 */
export interface PortfolioMediaRecord {
  id: string;
  slug: string;
  title: string;
  category: Exclude<PortfolioCategoryId, 'all' | 'featured'>;
  categoryLabel: string;
  mediaKind: PortfolioMediaKind;
  featured: boolean;
  aspectRatio: '3:4';
  mediaUrl: string | null;
  posterUrl?: string | null;
  beforeMediaUrl?: string | null;
  afterMediaUrl?: string | null;
  durationSeconds?: number | null;
  cutNotes: string;
  isClientConsented: boolean;
  isSamplePreviewOnly: boolean;
  createdAt: string;
}

export type ReviewPublicationStatus = 'pending_moderation' | 'published' | 'rejected' | 'sample_preview';

/**
 * Supabase-ready domain model for Blended Club client reviews.
 * Future table mapping: `client_reviews`
 */
export interface ReviewRecord {
  id: string;
  authorName: string;
  rating: number;
  serviceId: ServiceId;
  serviceLabel: string;
  comment: string;
  publishedAtLabel: string;
  status: ReviewPublicationStatus;
  photoUrl?: string | null;
  hasPublicationConsent: boolean;
  hasPhotoConsent: boolean;
  isSamplePreviewOnly: boolean;
}

export interface ReviewSubmissionInput {
  authorName: string;
  rating: number;
  serviceId: ServiceId;
  serviceLabel: string;
  comment: string;
  hasPublicationConsent: boolean;
  photoFile: File | null;
  hasPhotoConsent: boolean;
}

export interface ReviewValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ReviewSubmissionInput | 'form', string>>;
}

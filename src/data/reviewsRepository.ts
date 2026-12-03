import type {
  ReviewRecord,
  ReviewSubmissionInput,
  ReviewValidationResult,
} from './types';

/**
 * Published verified reviews.
 * Remains empty in production until Supabase storage and owner moderation are connected.
 */
const publishedReviews: ReviewRecord[] = [];

/**
 * Strictly non-production sample preview cards used only when explicitly toggled
 * to inspect the Blended Club review card design.
 */
const samplePreviewReviews: ReviewRecord[] = [
  {
    id: 'sample-rev-1',
    authorName: 'Sample Client',
    rating: 5,
    serviceId: 'standard',
    serviceLabel: 'Standard Haircut',
    comment:
      'Sample layout preview showing how approved Wheaton client reviews, star ratings, and cut feedback will display once published.',
    publishedAtLabel: 'Sample Layout',
    status: 'sample_preview',
    hasPublicationConsent: false,
    hasPhotoConsent: false,
    isSamplePreviewOnly: true,
  },
  {
    id: 'sample-rev-2',
    authorName: 'Sample Client',
    rating: 5,
    serviceId: 'house-call',
    serviceLabel: 'House Call',
    comment:
      'Sample layout preview illustrating how verified house-call reviews appear alongside service tags and five-star ratings.',
    publishedAtLabel: 'Sample Layout',
    status: 'sample_preview',
    hasPublicationConsent: false,
    hasPhotoConsent: false,
    isSamplePreviewOnly: true,
  },
  {
    id: 'sample-rev-3',
    authorName: 'Sample Client',
    rating: 5,
    serviceId: 'standard',
    serviceLabel: 'First-Time Standard Cut',
    comment:
      'Sample layout preview reserved for authentic first-time client stories after owner moderation approval.',
    publishedAtLabel: 'Sample Layout',
    status: 'sample_preview',
    hasPublicationConsent: false,
    hasPhotoConsent: false,
    isSamplePreviewOnly: true,
  },
];

export const reviewsRepository = {
  getPublishedReviews(): ReviewRecord[] {
    return publishedReviews.filter(
      (review) => review.status === 'published' && !review.isSamplePreviewOnly
    );
  },

  getSamplePreviewReviews(): ReviewRecord[] {
    return samplePreviewReviews;
  },

  validateSubmission(input: ReviewSubmissionInput): ReviewValidationResult {
    const errors: ReviewValidationResult['errors'] = {};

    const cleanName = input.authorName.trim();
    if (cleanName.length < 2) {
      errors.authorName = 'Enter at least 2 characters for your name.';
    } else if (cleanName.length > 48) {
      errors.authorName = 'Name must be 48 characters or fewer.';
    }

    if (input.rating < 1 || input.rating > 5 || !Number.isInteger(input.rating)) {
      errors.rating = 'Select a rating between 1 and 5 stars.';
    }

    const cleanComment = input.comment.trim();
    if (cleanComment.length < 12) {
      errors.comment = 'Please write at least 12 characters about your cut.';
    } else if (cleanComment.length > 500) {
      errors.comment = 'Review must be 500 characters or fewer.';
    }

    if (!input.hasPublicationConsent) {
      errors.hasPublicationConsent =
        'Publication consent is required before submitting a review.';
    }

    if (input.photoFile) {
      if (!input.photoFile.type.startsWith('image/')) {
        errors.photoFile = 'Only image files (JPG, PNG, WebP) are supported.';
      } else if (input.photoFile.size > 5 * 1024 * 1024) {
        errors.photoFile = 'Photo must be 5 MB or smaller.';
      }
      if (!input.hasPhotoConsent) {
        errors.hasPhotoConsent =
          'Confirm photo display permission to attach a haircut photo.';
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  },
};

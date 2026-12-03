import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { businessConfig } from '../../config/business';
import type { ServiceId } from '../../config/services';
import { reviewsRepository } from '../../data/reviewsRepository';
import type { ReviewValidationResult } from '../../data/types';
import { buildWhatsAppBookingUrl } from '../../utils/booking';
import { PerfectFadeSection } from '../motion/SignatureTransitions';
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  CrownMarkIcon,
  InstagramIcon,
  StarIcon,
  WhatsAppIcon,
} from '../ui/Icons';

export function BlendedClubReviews() {
  const publishedReviews = reviewsRepository.getPublishedReviews();
  const hasPublishedReviews = publishedReviews.length > 0;

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Review form state (validated honestly; never simulates live publication or storage)
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [serviceChoice, setServiceChoice] = useState<{
    id: ServiceId;
    label: string;
  }>({ id: 'standard', label: 'Standard Haircut ($20)' });
  const [comment, setComment] = useState('');
  const [hasPublicationConsent, setHasPublicationConsent] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [hasPhotoConsent, setHasPhotoConsent] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ReviewValidationResult['errors']>({});
  const [validatedDraftText, setValidatedDraftText] = useState<string | null>(null);
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setPhotoFile(file);
    setPhotoPreviewUrl(file ? URL.createObjectURL(file) : null);
    if (!file) {
      setHasPhotoConsent(false);
    }
  };

  const handleServiceSelectChange = (value: string) => {
    if (value === 'house-call') {
      setServiceChoice({ id: 'house-call', label: 'House Call ($30)' });
    } else if (value === 'first-time') {
      setServiceChoice({ id: 'standard', label: 'First-Time Standard Cut ($15)' });
    } else {
      setServiceChoice({ id: 'standard', label: 'Standard Haircut ($20)' });
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setValidationErrors({});
    setValidatedDraftText(null);
    setCopiedFeedback(false);
  };

  const handleCheckReview = (event: FormEvent) => {
    event.preventDefault();
    setValidatedDraftText(null);
    setCopiedFeedback(false);

    const result = reviewsRepository.validateSubmission({
      authorName,
      rating,
      serviceId: serviceChoice.id,
      serviceLabel: serviceChoice.label,
      comment,
      hasPublicationConsent,
      photoFile,
      hasPhotoConsent,
    });

    if (!result.valid) {
      setValidationErrors(result.errors);
      return;
    }

    setValidationErrors({});
    const formatted = [
      `Elias Blends Client Review (${rating}/5 stars)`,
      `Name: ${authorName.trim()}`,
      `Service: ${serviceChoice.label}`,
      `Feedback: "${comment.trim()}"`,
      `Publication Consent: Granted`,
    ].join('\n');
    setValidatedDraftText(formatted);
  };

  const handleCopyReview = async () => {
    if (!validatedDraftText) return;
    try {
      await navigator.clipboard.writeText(validatedDraftText);
      setCopiedFeedback(true);
      window.setTimeout(() => setCopiedFeedback(false), 2400);
    } catch {
      setCopiedFeedback(false);
    }
  };

  const directFeedbackWhatsAppUrl = validatedDraftText
    ? buildWhatsAppBookingUrl(validatedDraftText)
    : null;

  return (
    <PerfectFadeSection
      id="reviews"
      ariaLabel="The Blended Club — Reviews and Community"
      className="bg-[#09090E] py-16 md:py-24 border-b border-[#20202A]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#9898A8]">
              Client Community · Wheaton, MD
            </p>
            <h2 className="font-graffiti mt-2 text-[34px] sm:text-[46px] leading-[1.06] text-[#F7F5F0]">
              THE BLENDED CLUB
            </h2>
            <p className="mt-2.5 text-[16px] sm:text-[18px] font-medium text-[#E0E0E8]">
              Fresh cuts. Real people. Different styles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setValidationErrors({});
                setValidatedDraftText(null);
                setIsModalOpen(true);
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#E11D2E] px-6 py-2.5 text-[14px] font-bold text-[#F7F5F0] whitespace-nowrap transition-transform duration-150 hover:bg-[#C51424] active:scale-[0.97] cursor-pointer"
            >
              Write a Review
            </button>
          </div>
        </div>

        {/* Published Client Reviews (or Honest Community Launch Invitation — Zero Fake Reviews) */}
        {hasPublishedReviews ? (
          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
            {publishedReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between border border-[#262634] bg-[#0E0E15] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[16px] font-bold text-[#F7F5F0]">
                        {review.authorName}
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[#9E9EAB]">
                        {review.serviceLabel} · {review.publishedAtLabel}
                      </p>
                    </div>

                    <div
                      aria-label={`${review.rating} out of 5 stars`}
                      className="flex items-center gap-0.5 text-[#F5B700] shrink-0"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <StarIcon
                          key={idx}
                          filled={idx < review.rating}
                          className="h-4 w-4"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-[14px] leading-relaxed text-[#D4D4E0]">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  {review.photoUrl && (
                    <div className="mt-4 overflow-hidden border border-[#242432]">
                      <img
                        src={review.photoUrl}
                        alt={`Verified cut photo shared by ${review.authorName}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-44 w-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-9 border border-[#252533] bg-[#0D0D14] p-7 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#E11D2E]">
                  <CrownMarkIcon className="h-5 w-6" />
                  <span>Verified Client Stories Only</span>
                </div>
                <h3 className="font-display mt-2 text-[30px] sm:text-[38px] font-extrabold italic leading-[1.04] text-[#F7F5F0]">
                  REAL REVIEWS FROM WHEATON CLIENTS — NEVER FABRICATED
                </h3>
                <p className="mt-3 max-w-[600px] text-[15px] leading-relaxed text-[#C2C2CE]">
                  Every review featured in The Blended Club comes directly from real clients who have sat in Elias&apos;s chair. Just got blended? Draft your review or tag{' '}
                  <span className="font-semibold text-[#F7F5F0]">
                    {businessConfig.contact.instagramHandle}
                  </span>{' '}
                  after your cut.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setValidationErrors({});
                    setValidatedDraftText(null);
                    setIsModalOpen(true);
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#E11D2E] px-6 py-3 text-[14px] font-bold text-[#F7F5F0] whitespace-nowrap transition-transform duration-150 hover:bg-[#C51424] active:scale-[0.97] cursor-pointer"
                >
                  Write a Review
                </button>
                <a
                  href={businessConfig.contact.instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#343446] bg-[#13131D] px-5 py-2.5 text-[14px] font-semibold text-[#F7F5F0] whitespace-nowrap transition-colors hover:border-[#F7F5F0]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#E11D2E]" />
                  <span>Follow &amp; Tag {businessConfig.contact.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Honest Review Composer & Validation Modal (Zero Fake Live Submission) */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="write-review-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/90 p-4"
          onClick={handleCloseModal}
        >
          <div
            className="w-full max-w-[540px] max-h-[92vh] overflow-y-auto border border-[#2F2F40] bg-[#0D0D14] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#22222E] pb-4">
              <div>
                <h3
                  id="write-review-title"
                  className="font-display text-[30px] font-extrabold italic leading-none text-[#F7F5F0]"
                >
                  WRITE A REVIEW
                </h3>
                <p className="mt-1 text-[13px] text-[#9E9EAB]">
                  Share how your cut with Elias came out.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close review form"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#2A2A38] bg-[#14141E] text-[#F7F5F0] hover:border-[#E11D2E] cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 border-b border-[#1E1E29] pb-4 text-[12px] leading-relaxed text-[#A8A8B6]">
              On-site public review publishing opens soon. Completing this form prepares your review cleanly so you can send it straight to Elias for approval — nothing is stored or posted automatically here yet.
            </p>

            <form onSubmit={handleCheckReview} noValidate className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="review-author"
                  className="block text-[13px] font-semibold text-[#E0E0E8]"
                >
                  Your Name
                </label>
                <input
                  id="review-author"
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g., Marcus T."
                  className="mt-1.5 min-h-[44px] w-full border border-[#2C2C3B] bg-[#08080D] px-3.5 py-2.5 text-[14px] text-[#F7F5F0] placeholder:text-[#6E6E7E] focus:border-[#E11D2E] focus:outline-none"
                />
                {validationErrors.authorName && (
                  <p role="alert" className="mt-1 text-[12px] font-semibold text-[#FF5A67]">
                    {validationErrors.authorName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-[13px] font-semibold text-[#E0E0E8]">
                    Star Rating
                  </span>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} out of 5 stars`}
                        className="inline-flex h-10 w-10 items-center justify-center border border-[#2C2C3B] bg-[#08080D] text-[#F5B700] hover:border-[#F5B700] cursor-pointer"
                      >
                        <StarIcon filled={value <= rating} className="h-5 w-5" />
                      </button>
                    ))}
                  </div>
                  {validationErrors.rating && (
                    <p role="alert" className="mt-1 text-[12px] font-semibold text-[#FF5A67]">
                      {validationErrors.rating}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="review-service"
                    className="block text-[13px] font-semibold text-[#E0E0E8]"
                  >
                    Service Received
                  </label>
                  <select
                    id="review-service"
                    onChange={(e) => handleServiceSelectChange(e.target.value)}
                    defaultValue="standard"
                    className="mt-1.5 min-h-[44px] w-full border border-[#2C2C3B] bg-[#08080D] px-3 py-2.5 text-[14px] text-[#F7F5F0] focus:border-[#E11D2E] focus:outline-none"
                  >
                    <option value="standard">Standard Haircut ($20)</option>
                    <option value="first-time">First-Time Standard Cut ($15)</option>
                    <option value="house-call">House Call ($30)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="block text-[13px] font-semibold text-[#E0E0E8]"
                >
                  Your Experience
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="How did your fade, blend, and lineup come out?"
                  className="mt-1.5 w-full border border-[#2C2C3B] bg-[#08080D] px-3.5 py-2.5 text-[14px] text-[#F7F5F0] placeholder:text-[#6E6E7E] focus:border-[#E11D2E] focus:outline-none"
                />
                {validationErrors.comment && (
                  <p role="alert" className="mt-1 text-[12px] font-semibold text-[#FF5A67]">
                    {validationErrors.comment}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="review-photo"
                  className="block text-[13px] font-semibold text-[#E0E0E8]"
                >
                  Optional Fresh-Cut Photo (JPG, PNG, or WebP · Max 5 MB)
                </label>
                <input
                  id="review-photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="mt-1.5 block w-full text-[13px] text-[#C2C2CE] file:mr-3 file:border file:border-[#343446] file:bg-[#14141E] file:px-3 file:py-2 file:text-[12px] file:font-semibold file:text-[#F7F5F0] hover:file:border-[#E11D2E]"
                />
                {validationErrors.photoFile && (
                  <p role="alert" className="mt-1 text-[12px] font-semibold text-[#FF5A67]">
                    {validationErrors.photoFile}
                  </p>
                )}

                {photoPreviewUrl && (
                  <div className="mt-3 space-y-2.5">
                    <img
                      src={photoPreviewUrl}
                      alt="Selected haircut photo preview"
                      className="h-32 w-32 object-cover border border-[#2C2C3B]"
                    />
                    <label className="flex items-start gap-2.5 text-[12px] text-[#E0E0E8] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasPhotoConsent}
                        onChange={(e) => setHasPhotoConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#E11D2E]"
                      />
                      <span>
                        I confirm this photo is mine and grant Elias Blends permission to display it alongside my review if approved.
                      </span>
                    </label>
                    {validationErrors.hasPhotoConsent && (
                      <p role="alert" className="text-[12px] font-semibold text-[#FF5A67]">
                        {validationErrors.hasPhotoConsent}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Mandatory Publication Consent */}
              <div className="border-t border-[#20202C] pt-4">
                <label className="flex items-start gap-2.5 text-[12px] text-[#E0E0E8] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasPublicationConsent}
                    onChange={(e) => setHasPublicationConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#E11D2E]"
                  />
                  <span>
                    I give Elias Blends permission to review and feature my feedback publicly in The Blended Club.
                  </span>
                </label>
                {validationErrors.hasPublicationConsent && (
                  <p role="alert" className="mt-1 text-[12px] font-semibold text-[#FF5A67]">
                    {validationErrors.hasPublicationConsent}
                  </p>
                )}
              </div>

              {/* Honest Ready-to-Send State (Explicitly Clarifies Nothing Was Saved to a Database) */}
              {validatedDraftText && (
                <div
                  role="status"
                  className="border border-[#1446D8] bg-[#0C1429] p-4 space-y-3"
                >
                  <p className="text-[13px] leading-relaxed text-[#E8EEFF]">
                    <strong className="font-semibold text-[#F7F5F0]">
                      Ready to share (not stored online yet):
                    </strong>{' '}
                    Direct web review publishing is coming soon. You can send your formatted review straight to Elias on WhatsApp or copy it now.
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {directFeedbackWhatsAppUrl && (
                      <a
                        href={directFeedbackWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#E11D2E] px-4 py-2 text-[13px] font-bold text-[#F7F5F0] hover:bg-[#C51424]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Send to Elias on WhatsApp</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyReview}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#3A3A4E] bg-[#141422] px-4 py-2 text-[13px] font-semibold text-[#F7F5F0] hover:border-[#F7F5F0] cursor-pointer"
                    >
                      {copiedFeedback ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5 text-[#E11D2E]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-3.5 w-3.5" />
                          <span>Copy Review</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="min-h-[44px] border border-[#2C2C3B] px-4 py-2 text-[14px] font-semibold text-[#C2C2CE] hover:text-[#F7F5F0] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-full bg-[#E11D2E] px-6 py-2 text-[14px] font-bold text-[#F7F5F0] hover:bg-[#C51424] cursor-pointer"
                >
                  Prepare Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PerfectFadeSection>
  );
}

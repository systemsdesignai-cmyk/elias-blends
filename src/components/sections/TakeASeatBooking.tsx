import { useMemo, useState } from 'react';
import { businessConfig } from '../../config/business';
import { servicesList, type ServiceId } from '../../config/services';
import {
  buildBookingMessage,
  buildWhatsAppBookingUrl,
  calculateServicePrice,
  getInstagramDirectMessageUrl,
  getInstagramProfileUrl,
  isWhatsAppConfigured,
} from '../../utils/booking';
import {
  recommendEliasToFriend,
  shareEliasBlends,
  type ShareOutcome,
} from '../../utils/share';
import { TakeASeatStage } from '../motion/SignatureTransitions';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  CrownMarkIcon,
  InstagramIcon,
  MapPinIcon,
  RepeatIcon,
  ShareIcon,
  WhatsAppIcon,
} from '../ui/Icons';

interface TakeASeatBookingProps {
  selectedServiceId: ServiceId;
  isFirstTimeClient: boolean;
  onSelectService: (id: ServiceId) => void;
  onToggleFirstTime: (value: boolean) => void;
  onBookAgain: () => void;
}

const timePreferenceOptions = [
  'Flexible',
  'Morning (9 AM – 12 PM)',
  'Midday (12 PM – 3 PM)',
  'Afternoon (3 PM – 6 PM)',
  'Evening (6 PM – 9 PM)',
];

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function TakeASeatBooking({
  selectedServiceId,
  isFirstTimeClient,
  onSelectService,
  onToggleFirstTime,
  onBookAgain,
}: TakeASeatBookingProps) {
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Flexible');
  const [clientName, setClientName] = useState('');
  const [haircutStyle, setHaircutStyle] = useState('');
  const [houseCallArea, setHouseCallArea] = useState('');
  const [copiedState, setCopiedState] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const pricing = calculateServicePrice(selectedServiceId, isFirstTimeClient);
  const selectedService =
    servicesList.find((item) => item.id === selectedServiceId) ?? servicesList[0];

  const bookingMessage = useMemo(
    () =>
      buildBookingMessage({
        serviceId: selectedServiceId,
        isFirstTimeClient,
        preferredDate,
        preferredTime,
        clientName,
        haircutStyle,
        houseCallArea,
      }),
    [
      selectedServiceId,
      isFirstTimeClient,
      preferredDate,
      preferredTime,
      clientName,
      haircutStyle,
      houseCallArea,
    ]
  );

  const whatsappEnabled = isWhatsAppConfigured();
  const whatsappUrl = whatsappEnabled ? buildWhatsAppBookingUrl(bookingMessage) : null;
  const instagramDmUrl = getInstagramDirectMessageUrl();
  const instagramProfileUrl = getInstagramProfileUrl();

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopiedState(true);
      window.setTimeout(() => setCopiedState(false), 2600);
    } catch {
      setCopiedState(false);
    }
  };

  const announceShareOutcome = (outcome: ShareOutcome, actionLabel: string) => {
    if (outcome === 'shared') {
      setShareStatus(`${actionLabel} opened.`);
    } else if (outcome === 'copied') {
      setShareStatus(`${actionLabel} copied to clipboard.`);
    } else {
      return;
    }
    window.setTimeout(() => setShareStatus(null), 2800);
  };

  const handleShareBrand = async () => {
    const outcome = await shareEliasBlends();
    announceShareOutcome(outcome, 'Elias Blends link');
  };

  const handleRecommendFriend = async () => {
    const outcome = await recommendEliasToFriend();
    announceShareOutcome(outcome, 'Friend recommendation');
  };

  return (
    <section
      id="book"
      data-transition="take-a-seat"
      aria-label="Take a Seat — Book Your Cut With Elias"
      className="relative scroll-mt-20 overflow-hidden bg-[#060608] py-16 md:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 eb-halftone opacity-55" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Transition 06 — Take a Seat Illustrated Chair & Headline Stage */}
        <TakeASeatStage />

        {/* Immediately Accessible 3-Step Booking Workspace (Zero Animation Lockout) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Steps 1 & 2 */}
          <div className="lg:col-span-7 border border-[#252534] bg-[#0D0D14] p-6 sm:p-8 space-y-7">
            {/* Step 1: Choose Your Service */}
            <div>
              <span className="block font-display text-[16px] font-bold uppercase tracking-[0.08em] text-[#E11D2E]">
                Step 1 · Choose Your Service
              </span>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {servicesList.map((service) => {
                  const isSelected = selectedServiceId === service.id;
                  const itemPrice = calculateServicePrice(service.id, isFirstTimeClient);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      aria-pressed={isSelected}
                      className={`flex items-center justify-between border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#E11D2E] bg-[#171118]'
                          : 'border-[#272736] bg-[#09090F] hover:border-[#424256]'
                      }`}
                    >
                      <div>
                        <span className="block text-[15px] font-bold text-[#F7F5F0]">
                          {service.name}
                        </span>
                        <span className="block text-[12px] text-[#9E9EAB]">
                          {service.id === 'house-call'
                            ? 'At your location · Flat $30'
                            : isFirstTimeClient
                            ? 'First-time 25% off ($15)'
                            : 'Wheaton, MD · Standard $20'}
                        </span>
                      </div>
                      <span className="font-display text-[30px] font-extrabold italic text-[#F7F5F0] tabular-nums">
                        ${itemPrice.finalPrice}
                      </span>
                    </button>
                  );
                })}
              </div>

              <label className="mt-4 flex items-start gap-3 border border-[#22222F] bg-[#09090F] px-4 py-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFirstTimeClient}
                  onChange={(e) => onToggleFirstTime(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#E11D2E]"
                />
                <span className="text-[13px] leading-snug text-[#E0E0E8]">
                  <strong className="font-semibold text-[#F7F5F0]">
                    First time getting blended with Elias (25% off Standard Haircut → $15)
                  </strong>{' '}
                  <span className="text-[#9E9EAB]">
                    · Applies to Standard Haircuts only. House Calls remain $30 flat.
                  </span>
                </span>
              </label>
            </div>

            {/* Step 2: Select Preferred Date & Time + Optional Details */}
            <div className="border-t border-[#1F1F2C] pt-6">
              <span className="block font-display text-[16px] font-bold uppercase tracking-[0.08em] text-[#E11D2E]">
                Step 2 · Select Preferred Date &amp; Time
              </span>
              <p className="mt-1 text-[12px] text-[#9494A3]">
                {businessConfig.bookingPolicy.hoursNote}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[13px] font-semibold text-[#E0E0E8]"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full border border-[#2C2C3B] bg-[#08080D] px-3.5 py-2.5 text-[14px] text-[#F7F5F0] [color-scheme:dark] focus:border-[#E11D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-[13px] font-semibold text-[#E0E0E8]"
                  >
                    Preferred Time Window
                  </label>
                  <select
                    id="booking-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full border border-[#2C2C3B] bg-[#08080D] px-3.5 py-2.5 text-[14px] text-[#F7F5F0] focus:border-[#E11D2E] focus:outline-none"
                  >
                    {timePreferenceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[13px] font-semibold text-[#E0E0E8]"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="First name"
                    className="mt-1.5 min-h-[44px] w-full border border-[#2C2C3B] bg-[#08080D] px-3.5 py-2.5 text-[14px] text-[#F7F5F0] placeholder:text-[#6E6E7E] focus:border-[#E11D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-style"
                    className="block text-[13px] font-semibold text-[#E0E0E8]"
                  >
                    Haircut Style (Optional)
                  </label>
                  <input
                    id="booking-style"
                    type="text"
                    value={haircutStyle}
                    onChange={(e) => setHaircutStyle(e.target.value)}
                    placeholder="e.g., Mid drop fade, low taper"
                    className="mt-1.5 min-h-[44px] w-full border border-[#2C2C3B] bg-[#08080D] px-3.5 py-2.5 text-[14px] text-[#F7F5F0] placeholder:text-[#6E6E7E] focus:border-[#E11D2E] focus:outline-none"
                  />
                </div>
              </div>

              {selectedServiceId === 'house-call' && (
                <div className="mt-4">
                  <label
                    htmlFor="booking-house-area"
                    className="block text-[13px] font-semibold text-[#E0E0E8]"
                  >
                    House-Call Neighborhood / Area (Optional)
                  </label>
                  <input
                    id="booking-house-area"
                    type="text"
                    value={houseCallArea}
                    onChange={(e) => setHouseCallArea(e.target.value)}
                    placeholder="e.g., Wheaton Hills, Glenmont, Silver Spring border"
                    className="mt-1.5 min-h-[44px] w-full border border-[#2C2C3B] bg-[#08080D] px-3.5 py-2.5 text-[14px] text-[#F7F5F0] placeholder:text-[#6E6E7E] focus:border-[#E11D2E] focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Step 3: Message Elias (WhatsApp + Instagram Direct) */}
          <div className="lg:col-span-5 border-t-2 border-[#E11D2E] border-x border-b border-x-[#2B2B3A] border-b-[#2B2B3A] bg-[#0F0F17] p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#232330] pb-4">
              <div>
                <p className="font-display text-[15px] font-bold uppercase tracking-[0.08em] text-[#E11D2E]">
                  Step 3 · Message Elias
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-[#C2C2CE]">
                  <MapPinIcon className="h-3.5 w-3.5 text-[#E11D2E]" />
                  <span>{businessConfig.location.displayFull}</span>
                </p>
              </div>
              <CrownMarkIcon className="h-7 w-9 text-[#E11D2E]" />
            </div>

            {/* Live Price Summary */}
            <div className="mt-4 flex items-baseline justify-between">
              <div>
                <p className="text-[16px] font-bold text-[#F7F5F0]">
                  {selectedService.name}
                </p>
                <p className="text-[12px] text-[#9E9EAB]">{pricing.pricingNote}</p>
              </div>
              <div className="text-right shrink-0 ml-4">
                {pricing.discountApplied && (
                  <span className="mr-2 font-display text-[20px] font-bold text-[#828291] line-through decoration-[#E11D2E] tabular-nums">
                    ${pricing.basePrice}
                  </span>
                )}
                <span className="font-display text-[42px] font-extrabold italic leading-none text-[#F7F5F0] tabular-nums">
                  ${pricing.finalPrice}
                </span>
              </div>
            </div>

            {/* Concise Generated Appointment Request */}
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#9E9EAB]">
                  Your Appointment Request
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#F7F5F0] hover:text-[#E11D2E] cursor-pointer"
                >
                  {copiedState ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-[#E11D2E]" />
                      <span className="text-[#E11D2E]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-2 whitespace-pre-wrap border border-[#242432] bg-[#08080D] p-3.5 font-body text-[13px] leading-relaxed text-[#E0E0E8]">
                {bookingMessage}
              </pre>
            </div>

            {/* Direct Messaging Actions */}
            <div className="mt-5 space-y-3">
              {/* Primary Confirmed WhatsApp Action */}
              {whatsappEnabled && whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#E11D2E] px-5 py-3 text-[15px] font-bold text-[#F7F5F0] transition-transform duration-150 hover:bg-[#C51424] active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Book on WhatsApp</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              )}

              {/* Primary Instagram Direct Message Action */}
              <a
                href={instagramDmUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCopyMessage}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-[#F7F5F0]/80 bg-[#13131E] px-5 py-3 text-[15px] font-bold text-[#F7F5F0] transition-colors duration-150 hover:border-[#F7F5F0] hover:bg-[#1B1B2A]"
              >
                <InstagramIcon className="h-5 w-5 text-[#E11D2E]" />
                <span>Copy &amp; DM {businessConfig.contact.instagramHandle}</span>
              </a>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[12px] text-[#9E9EAB]">
                <span>WhatsApp: {businessConfig.contact.whatsappDisplay}</span>
                <a
                  href={instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#4A4A5E] underline-offset-2 hover:text-[#F7F5F0]"
                >
                  Open Instagram Profile Fallback
                </a>
              </div>
            </div>

            {/* Non-Automatic Confirmation Disclaimer */}
            <div className="mt-5 border-t border-[#222230] pt-4">
              <p className="text-[12px] leading-relaxed text-[#9898A8]">
                <strong className="font-semibold text-[#D8D8E0]">
                  Please note:
                </strong>{' '}
                {businessConfig.bookingPolicy.confirmationDisclaimer}
              </p>
            </div>
          </div>
        </div>

        {/* Lightweight Customer Retention & Organic Word-of-Mouth Strip */}
        <div className="mt-8 border border-[#222230] bg-[#0B0B11] px-5 py-5 sm:px-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-[20px] font-extrabold italic uppercase tracking-[0.03em] text-[#F7F5F0]">
                Already Blended? Pass It On.
              </p>
              <p className="mt-0.5 text-[13px] text-[#A8A8B6]">
                Quick repeat booking for returning clients, or share Elias Blends with a friend in Wheaton.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBookAgain}
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#323244] bg-[#13131E] px-4 py-2 text-[13px] font-semibold text-[#F7F5F0] whitespace-nowrap transition-colors hover:border-[#E11D2E] cursor-pointer"
              >
                <RepeatIcon className="h-4 w-4 text-[#E11D2E]" />
                <span>Book Again ($20)</span>
              </button>

              <button
                type="button"
                onClick={handleRecommendFriend}
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#323244] bg-[#13131E] px-4 py-2 text-[13px] font-semibold text-[#F7F5F0] whitespace-nowrap transition-colors hover:border-[#F7F5F0] cursor-pointer"
              >
                <ShareIcon className="h-4 w-4 text-[#E11D2E]" />
                <span>Recommend to a Friend</span>
              </button>

              <button
                type="button"
                onClick={handleShareBrand}
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#323244] bg-[#13131E] px-4 py-2 text-[13px] font-semibold text-[#D8D8E0] whitespace-nowrap transition-colors hover:border-[#F7F5F0] hover:text-[#F7F5F0] cursor-pointer"
              >
                <CopyIcon className="h-4 w-4" />
                <span>Share Link</span>
              </button>
            </div>
          </div>

          {shareStatus && (
            <p role="status" className="mt-3 text-[12px] font-semibold text-[#E11D2E]">
              {shareStatus}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}


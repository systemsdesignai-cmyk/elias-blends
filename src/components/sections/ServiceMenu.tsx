import { firstTimeOffer, servicesList, type ServiceId } from '../../config/services';
import { calculateServicePrice } from '../../utils/booking';
import { RazorSliceSection } from '../motion/SignatureTransitions';
import { ArrowRightIcon, CheckIcon, CrownMarkIcon, HomeChairIcon, ScissorsIcon } from '../ui/Icons';

interface ServiceMenuProps {
  selectedServiceId: ServiceId;
  isFirstTimeClient: boolean;
  onSelectService: (id: ServiceId) => void;
  onToggleFirstTime: (value: boolean) => void;
  onProceedToBooking: () => void;
}

export function ServiceMenu({
  selectedServiceId,
  isFirstTimeClient,
  onSelectService,
  onToggleFirstTime,
  onProceedToBooking,
}: ServiceMenuProps) {
  const activeBreakdown = calculateServicePrice(selectedServiceId, isFirstTimeClient);
  const activeService = servicesList.find((s) => s.id === selectedServiceId) ?? servicesList[0];

  return (
    <RazorSliceSection
      id="pricing"
      ariaLabel="Our Menu — Pricing and Services"
      className="bg-[#060608] py-16 md:py-24 border-b border-[#20202A]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header + First-Time Toggle */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#9898A8]">
              Straightforward Pricing · Wheaton, MD
            </p>
            <h2 className="font-graffiti mt-2 text-[34px] sm:text-[46px] leading-[1.06] text-[#F7F5F0]">
              OUR MENU
            </h2>
            <p className="mt-3 max-w-[540px] text-[15px] leading-relaxed text-[#C2C2CE]">
              Simple, transparent rates with zero surprise add-ons. Choose your cut below to lock in your estimate and jump straight to booking.
            </p>
          </div>

          {/* Interactive First-Time Client Switch (Static, High-Contrast) */}
          <div className="flex items-center justify-between gap-4 border border-[#2C2C3B] bg-[#0F0F16] px-4 py-3.5 sm:px-5">
            <div>
              <p className="text-[14px] font-bold text-[#F7F5F0]">
                First-time client? ({firstTimeOffer.discountLabel})
              </p>
              <p className="text-[12px] text-[#9E9EAB]">
                Standard Haircut drops from $20 to $15
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isFirstTimeClient}
              aria-label="Apply 25% first-time client discount to Standard Haircut"
              onClick={() => onToggleFirstTime(!isFirstTimeClient)}
              className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border transition-colors duration-150 cursor-pointer ${
                isFirstTimeClient
                  ? 'border-[#E11D2E] bg-[#E11D2E]'
                  : 'border-[#38384A] bg-[#1B1B26]'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 rounded-full bg-[#F7F5F0] transition-transform duration-150 ${
                  isFirstTimeClient ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Service Selection + Rate Sheet */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {servicesList.map((service) => {
              const isSelected = selectedServiceId === service.id;
              const priceInfo = calculateServicePrice(service.id, isFirstTimeClient);
              const Icon = service.id === 'house-call' ? HomeChairIcon : ScissorsIcon;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  aria-pressed={isSelected}
                  className={`group relative flex flex-col justify-between border p-6 text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-[#E11D2E] bg-[#131018]'
                      : 'border-[#252533] bg-[#0D0D14] hover:border-[#424256]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-11 w-11 items-center justify-center border transition-colors ${
                            isSelected
                              ? 'border-[#E11D2E] bg-[#E11D2E] text-[#F7F5F0]'
                              : 'border-[#2B2B3A] bg-[#14141E] text-[#F7F5F0]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-[26px] font-extrabold italic leading-none text-[#F7F5F0]">
                            {service.name}
                          </h3>
                          <p className="mt-1 text-[12px] text-[#9E9EAB]">
                            {service.locationNote}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        {priceInfo.discountApplied && (
                          <span className="block font-display text-[18px] font-bold text-[#8E8E9E] line-through decoration-[#E11D2E] tabular-nums leading-none">
                            ${priceInfo.basePrice}
                          </span>
                        )}
                        <span className="font-display text-[42px] font-extrabold italic leading-none text-[#F7F5F0] tabular-nums">
                          ${priceInfo.finalPrice}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-[14px] leading-relaxed text-[#C6C6D2]">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#20202C] pt-4">
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-[13px] text-[#E0E0E8]"
                        >
                          <CheckIcon className="h-4 w-4 text-[#E11D2E] shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#20202C] pt-4 text-[13px] font-bold">
                    <span className={isSelected ? 'text-[#E11D2E]' : 'text-[#9E9EAB]'}>
                      {isSelected ? 'Selected' : 'Select Service'}
                    </span>
                    <span className="font-display text-[16px] uppercase tracking-[0.06em] text-[#F7F5F0] tabular-nums">
                      ${priceInfo.finalPrice} Total
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Official Rate Sheet & Live Estimate */}
          <div className="lg:col-span-4 flex flex-col justify-between border-t-2 border-[#E11D2E] border-x border-b border-x-[#262634] border-b-[#262634] bg-[#0D0D14] p-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#22222E] pb-4">
                <p className="font-display text-[24px] font-extrabold italic uppercase tracking-[0.04em] text-[#F7F5F0]">
                  Price List
                </p>
                <CrownMarkIcon className="h-6 w-8 text-[#E11D2E]" />
              </div>

              <dl className="mt-4 divide-y divide-[#1E1E28] text-[15px]">
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#E0E0E8]">Standard Haircut</dt>
                  <dd className="font-display text-[24px] font-bold text-[#F7F5F0] tabular-nums">
                    $20
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#F7F5F0] font-semibold">
                    First-Time Standard Cut
                    <span className="block text-[12px] font-normal text-[#E11D2E]">
                      25% first-visit discount
                    </span>
                  </dt>
                  <dd className="font-display text-[24px] font-extrabold text-[#E11D2E] tabular-nums">
                    $15
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#E0E0E8]">
                    House Call
                    <span className="block text-[12px] font-normal text-[#9494A3]">
                      Flat rate · discount excluded
                    </span>
                  </dt>
                  <dd className="font-display text-[24px] font-bold text-[#F7F5F0] tabular-nums">
                    $30
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-[#242432] pt-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#9494A3]">
                    Selected Estimate
                  </p>
                  <p className="text-[15px] font-bold text-[#F7F5F0]">
                    {activeService.name}
                  </p>
                </div>
                <p className="font-display text-[44px] font-extrabold italic leading-none text-[#F7F5F0] tabular-nums">
                  ${activeBreakdown.finalPrice}
                </p>
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-[#9E9EAB]">
                {activeBreakdown.pricingNote}
              </p>

              <button
                type="button"
                onClick={onProceedToBooking}
                className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#E11D2E] px-5 py-3 text-[15px] font-bold text-[#F7F5F0] transition-transform duration-150 hover:bg-[#C51424] active:scale-[0.98] cursor-pointer"
              >
                <span>Book {activeService.shortName} — ${activeBreakdown.finalPrice}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </RazorSliceSection>
  );
}

import { ArrowRight } from 'lucide-react';
import { PRICING_TIERS } from '../data/workshopData';

export function ChooseYourDay({ onSelectTier }) {
  return (
    <section
      id="choose-your-day"
      className="relative overflow-hidden bg-[#f4d98d] py-16 sm:py-20 lg:min-h-[884px] lg:pt-[100px]"
    >
      {/* Constrained decorative canvas so florals stay anchored to the cards on zoom in/out */}
      <div
        className="pointer-events-none select-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1680px]"
        aria-hidden="true"
      >
        <img
          src="/images/choose-floral-topleft.png"
          alt=""
          className="absolute left-0 top-2 w-[280px] sm:w-[540px] lg:w-[740px] max-w-none brightness-0 invert opacity-45 sm:opacity-55"
        />
        <img
          src="/images/choose-floral-bottomright.png"
          alt=""
          className="absolute right-0 bottom-2 w-[280px] sm:w-[540px] lg:w-[740px] max-w-none brightness-0 invert opacity-45 sm:opacity-55"
        />
      </div>

      <div className="relative workshop-container workshop-container--wide">
        <h2 className="font-serif text-[40px] sm:text-[52px] leading-none lg:px-[9px] font-normal text-[#111111]">
          Choose your day
        </h2>

        <div className="mt-10 sm:mt-12 xl:mt-[92px] grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-5 items-stretch">
          {PRICING_TIERS.map((tier, index) => (
            <article
              key={tier.id}
              className={`flex flex-col justify-between rounded-[20px] bg-white min-w-0 px-5 sm:col-span-2 xl:col-span-1 xl:min-h-[380px] transition-shadow ${
                index === 3 ? 'lg:col-start-2 xl:col-start-auto' : ''
              } ${index === 4 ? 'sm:col-start-2 lg:col-start-auto' : ''} ${
                tier.featured
                  ? 'border-[3.5px] border-[#c65b83] pt-8 sm:pt-10 pb-7 sm:pb-8 xl:-my-2'
                  : 'border-[2.5px] border-[#43644a] pt-8 sm:pt-10 pb-6 sm:pb-7 hover:shadow-md'
              }`}
            >
              <div>
                <p className="min-h-[20px] empty:hidden sm:empty:block text-[12px] xl:text-sm font-medium tracking-[0.01em] text-[#111111]">
                  {tier.badge}
                </p>
                <h3 className="mt-1 text-[19px] xl:text-[23px] font-bold leading-snug text-[#000000]">
                  {tier.title}
                </h3>
                <p className="mt-2.5 text-[28px] xl:text-[36px] font-bold tracking-tight text-[#000000]">
                  {tier.priceDisplay}
                </p>
                <p className="mt-3.5 text-[13px] xl:text-base leading-[1.45] text-[#6b6b6b]">
                  {tier.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#e8e8e8] pt-5">
                <button
                  type="button"
                  onClick={() => onSelectTier(tier.choiceValue)}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-3 py-3 min-h-11 xl:min-h-[60px] text-[13px] xl:text-base font-medium transition-colors cursor-pointer ${
                    tier.featured
                      ? 'bg-[#c65b83] text-[#1a1a1a] hover:bg-[#b24b72] hover:text-white'
                      : 'bg-[#43644a] text-white hover:bg-[#35513b]'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 sm:mt-14 xl:mt-[70px] text-center text-[14.5px] sm:text-[16px] xl:text-[20px] font-medium text-[#111111]">
          Prices are per person unless stated. Only a limited number of seats are available in each
          session.
        </p>
      </div>
    </section>
  );
}

import { AUDIENCE_CARDS } from '../data/workshopData';

function FlourishOrnament({ flip = false }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`hidden sm:block h-8 w-14 lg:h-16 lg:w-20 shrink-0 text-[#43644a]/45 ${flip ? '-scale-x-100' : ''}`}
    >
      <path
        d="M58 22 C 44 22, 34 10, 20 10 C 12 10, 8 15, 12 19 C 15 22, 21 19, 18 15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M56 26 C 40 28, 28 24, 14 26 C 8 27, 6 32, 11 34 C 15 36, 19 32, 16 29"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M50 18 C 38 14, 30 4, 24 4 C 20 4, 19 8, 23 9"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="34" cy="34" r="1.5" fill="currentColor" />
      <circle cx="26" cy="36" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function WhoThisDayIsFor() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:min-h-[871px] lg:pt-[76px]">
      <div className="workshop-container workshop-container--wide">
        <h2 className="font-serif text-[40px] sm:text-[50px] leading-[1.2] lg:px-[12px] font-normal text-[#43644a]">
          Who this day is for
        </h2>

        <div className="mt-10 lg:mt-[84px] grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4 lg:gap-5">
          {AUDIENCE_CARDS.map((card) => (
            <article key={card.id} className="flex flex-col gap-3 lg:gap-6">
              <div className="aspect-[10/11] w-full overflow-hidden rounded-[18px] border border-black/20 bg-[#f4f1ea]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className={`h-full w-full object-cover ${card.objectPosition} transition-transform duration-500 hover:scale-[1.03]`}
                />
              </div>
              <div
                className={`flex flex-1 min-h-[62px] lg:min-h-[84px] items-center justify-center rounded-[12px] px-2.5 py-3 sm:px-4 text-center text-[13.5px] lg:text-base font-semibold leading-snug ${card.pillColor}`}
              >
                {card.caption}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 lg:mt-10 flex items-center justify-center gap-4">
          <FlourishOrnament />
          <p className="text-center text-[18px] sm:text-[21px] lg:text-[28px] font-medium text-[#43644a]">
            If you have never held a paintbrush, you’re exactly who we planned this for
          </p>
          <FlourishOrnament flip />
        </div>
      </div>
    </section>
  );
}

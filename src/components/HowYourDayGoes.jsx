import { SESSIONS } from '../data/workshopData';

export function HowYourDayGoes({ onSelectSession }) {
  return (
    <section id="how-your-day-goes" className="relative overflow-hidden bg-white py-16 sm:py-20 lg:min-h-[1063px] lg:pt-[76px]">
      {/* Constrained decorative canvas so zooming out never detaches the floral */}
      <div
        className="pointer-events-none select-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1680px]"
        aria-hidden="true"
      >
        <img
          src="/images/floral-motif.png"
          alt=""
          className="hidden sm:block absolute right-0 top-[2%] h-[95%] w-auto object-contain object-right opacity-55"
        />
      </div>

      <div className="workshop-container relative">
        <h2 className="font-serif text-[40px] sm:text-[50px] leading-[1.1] font-normal text-[#2b2e2d]">
          How your day goes
        </h2>
        <p className="mt-4 text-[15px] lg:mt-[30px] lg:text-base text-[#4a4a4a]">
          Take both workshops for the full day, or pick one. Two sessions, two creations, a break in
          between.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10">
          {SESSIONS.map((session) => (
            <article
              key={session.id}
              className={`overflow-hidden rounded-[26px] lg:min-h-[643px] lg:rounded-[40px] ${session.cardBg} ${session.cardBorder} flex flex-col`}
            >
              <div className="aspect-[8/5] max-h-[240px] md:h-[240px] w-full overflow-hidden">
                <img
                  src={session.image}
                  alt={session.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9 lg:p-10">
                <div>
                  <p className={`text-sm lg:text-base font-medium tracking-[0.01em] ${session.eyebrowColor}`}>
                    {session.timeLabel}
                  </p>
                  <h3 className={`mt-1.5 text-[24px] sm:text-[26px] lg:text-[30px] font-semibold leading-snug ${session.titleColor}`}>
                    {session.title}
                  </h3>
                  <p className="mt-3.5 text-[14.5px] lg:text-base leading-snug text-[#2f2f2f]">
                    {session.description}
                  </p>

                  <ul className="mt-5 space-y-1 text-sm lg:text-base text-[#2a2a2a]">
                    {session.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#333]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectSession?.(session.choiceValue)}
                    className="w-full rounded-full bg-[#fbf8f0] py-3.5 text-[15px] lg:min-h-[60px] lg:text-lg font-medium text-[#2b2e2d] shadow-xs hover:bg-white hover:scale-[1.005] active:scale-[0.995] transition-all cursor-pointer"
                  >
                    Reserve my seat
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-11 lg:mt-16 text-center text-[18px] sm:text-[21px] lg:text-[28px] font-medium text-[#2b2e2d]">
          12 to 3 PM: tea, a snack and time to wander the streets nearby
        </p>
      </div>
    </section>
  );
}

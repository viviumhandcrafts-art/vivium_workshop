import { HERO_PILLS } from '../data/workshopData';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f6ede0] text-[#43644a] lg:min-h-[732px]">
      {/* Watercolor & Jewelry Flatlay Background */}
      <img
        src="/images/hero-watercolor.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="hero-art absolute inset-y-0 h-full object-cover object-[35%_center] lg:object-bottom"
      />
      {/* Gentle parchment veil on mobile/small screens so text stays effortlessly readable */}
      <div
        className="absolute inset-0 lg:opacity-40 xl:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(246, 237, 224, 0.78) 0%, rgba(246, 237, 224, 0.68) 100%)',
        }}
      />

      <div className="workshop-container relative py-12 sm:py-20 lg:pt-[86px]">
        <div className="max-w-[1210px]">
          <h1 className="font-serif text-[clamp(2.25rem,11.8vw,3rem)] sm:text-[68px] lg:text-[80px] leading-none text-[#43644a] font-normal">
            Don’t buy a souvenir.
            <br />
            Make one.
          </h1>

          <p className="mt-5 sm:mt-6 max-w-[1027px] text-base sm:text-[20px] lg:text-2xl leading-[1.35] text-[#43644a] font-normal">
            One day in Pondicherry, two workshops. Paint the town in the morning, <br className="hidden xl:block" /> craft your own
            pendant in the afternoon, and carry home something nobody else has.
          </p>

          {/* 4 Solid Color Info Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3 lg:mt-12 lg:grid lg:grid-cols-[243fr_230fr_370fr_331fr]">
            {HERO_PILLS.map((pill) => (
              <span
                key={pill.label}
                className={`inline-flex items-center justify-center rounded-[12px] px-4 sm:px-6 lg:px-3 xl:px-6 py-2.5 sm:py-3.5 text-[13.5px] sm:text-[14.5px] lg:min-h-[76px] lg:text-base xl:text-lg text-center font-medium ${pill.colors}`}
              >
                {pill.label}
              </span>
            ))}
          </div>

          {/* Primary CTA */}
          <div className="mt-8 sm:mt-10 flex flex-col items-start lg:mt-[89px]">
            <a
              href="#reserve"
              className="inline-flex items-center justify-center rounded-full bg-[#43644a] px-9 sm:px-10 py-3.5 text-[15px] lg:min-h-[60px] lg:min-w-[277px] lg:text-lg font-medium text-[#fbf8f0] hover:bg-[#35513b] hover:scale-[1.01] active:scale-[0.99] transition-all"
            >
              Reserve my seat
            </a>
            <p className="mt-2 text-[12px] lg:text-sm tracking-[0.01em] text-[#3a523f]">
              Materials included. Seats are limited.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

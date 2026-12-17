export function BottomCtaBanner() {
  const marqueeText = 'Vivium · Workshops in Pondicherry · 26 December';

  return (
    <section className="overflow-hidden">
      {/* Teal CTA Banner with Crisp Paisley Ornaments (direct children so mix-blend-screen blends seamlessly) */}
      <div className="relative bg-[#4c9b9a] text-white py-20 sm:py-24 lg:min-h-[428px] lg:pt-[90px] lg:pb-14 overflow-hidden">
        <img
          src="/images/paisley-top.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute banner-ornament-start -top-6 w-[220px] lg:w-[340px] opacity-65 mix-blend-screen -scale-x-100"
        />
        <img
          src="/images/paisley-bottom.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute banner-ornament-start -bottom-6 w-[220px] lg:w-[340px] opacity-65 mix-blend-screen -scale-x-100"
        />
        <img
          src="/images/paisley-top.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute banner-ornament-end -top-6 w-[220px] lg:w-[340px] opacity-65 mix-blend-screen"
        />
        <img
          src="/images/paisley-bottom.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute banner-ornament-end -bottom-6 w-[220px] lg:w-[340px] opacity-65 mix-blend-screen"
        />

        <div className="relative mx-auto max-w-[815px] px-6 sm:px-10">
          <div className="flex flex-col items-start text-left">
            <h2 className="font-serif text-[46px] sm:text-[62px] lg:text-[80px] leading-none font-normal text-white">
              Don’t buy a souvenir.
              <br />
              Make one.
            </h2>

            <div className="mt-8 lg:mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-7">
              <p className="text-[15px] sm:text-[16px] lg:text-[22px] text-[#1a1a1a] font-semibold">
                Seats fill quickly in holiday season
              </p>
              <a
                href="#reserve"
                className="inline-flex items-center justify-center rounded-full bg-[#fbf8f0] px-9 py-3 text-[14.5px] lg:min-h-[60px] lg:min-w-[277px] lg:text-lg font-medium text-[#1a1a1a] shadow-sm hover:bg-white hover:scale-[1.01] transition-all"
              >
                Reserve my seat
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Warm Butter-Gold Marquee Strip */}
      <div className="bg-[#f4d98d] py-3.5 lg:py-[23px] text-[#2a2210] overflow-hidden border-t border-black/5">
        <span className="sr-only">{marqueeText}</span>
        <div className="animate-marquee whitespace-nowrap text-[12.5px] font-medium tracking-[0.02em]" aria-hidden="true">
          {[0, 1].map((group) => (
            <div key={group} className="flex min-w-[100vw] shrink-0 items-center justify-around gap-12 pr-12">
              {Array.from({ length: 10 }, (_, index) => (
                <span key={index}>{marqueeText}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

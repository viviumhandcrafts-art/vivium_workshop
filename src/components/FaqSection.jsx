import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/workshopData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="relative overflow-hidden bg-white py-16 sm:py-24 lg:min-h-[844px] lg:py-[88px]">
      {/* Constrained decorative canvas so FAQ floral stays aligned on zoom */}
      <div
        className="pointer-events-none select-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1680px]"
        aria-hidden="true"
      >
        <img
          src="/images/background-faq.png"
          alt=""
          className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 h-[95%] w-auto max-w-none opacity-75"
        />
      </div>

      <div className="workshop-container relative">
        <h2 className="font-serif text-[40px] sm:text-[50px] leading-[1.1] font-normal text-[#1a1a1a]">
          Questions people ask
        </h2>

        <div className="mt-10 lg:mt-[84px] space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden transition-all ${
                  isOpen ? 'rounded-[28px]' : 'rounded-full'
                } ${item.bg} ${item.border}`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:min-h-[88px] lg:px-10 text-left cursor-pointer"
                >
                  <span className="text-[16px] sm:text-[17px] lg:text-[23px] font-semibold text-[#1a1a1a]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 lg:h-8 lg:w-8 shrink-0 text-[#1a1a1a] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-8 lg:px-10 pb-6 pt-0 text-[14.5px] leading-[1.65] text-[#2f2f2f]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Paintbrush, KeyRound, Image } from 'lucide-react';
import { TAKE_HOME_ITEMS } from '../data/workshopData';

function PendantIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 4c0 4 2.2 7 5 7s5-3 5-7" />
      <circle cx="12" cy="15.5" r="3.5" />
      <circle cx="12" cy="15.5" r="1" fill="currentColor" />
    </svg>
  );
}

function TakeHomeIcon({ type }) {
  const cls = 'h-6 w-6 xl:h-10 xl:w-10 text-[#914032]';
  switch (type) {
    case 'paintbrush':
      return <Paintbrush className={cls} />;
    case 'pendant':
      return <PendantIcon className={cls} />;
    case 'key':
      return <KeyRound className={cls} />;
    case 'photo':
      return <Image className={cls} />;
    default:
      return null;
  }
}

export function WhatYouTakeHome() {
  return (
    <section className="bg-[#914032] text-white pt-16 sm:pt-24 pb-8 lg:min-h-[537px] lg:pt-[100px]">
      <div className="workshop-container">
        <h2 className="font-serif text-[40px] sm:text-[50px] leading-[1.1] font-normal text-[#f4d98d]">
          What you take home
        </h2>

        <div className="mt-11 xl:mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {TAKE_HOME_ITEMS.map((item) => (
            <div key={item.id} className="flex items-start gap-4">
              <div className="flex h-14 w-14 xl:h-20 xl:w-20 shrink-0 items-center justify-center rounded-full bg-[#fbf8f0] ring-4 ring-[#e7be61]">
                <TakeHomeIcon type={item.icon} />
              </div>
              <div className="pt-0.5">
                <h3 className="text-base xl:text-[22px] font-semibold text-[#f4d98d]">{item.title}</h3>
                <p className="mt-1 text-[13.5px] lg:text-base leading-snug text-[#f6ede0]/90">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none select-none mt-10 lg:mt-[68px] w-full overflow-hidden" aria-hidden="true">
        <img
          src="/images/vine-border.png"
          alt=""
          className="mx-auto w-full max-w-[1920px] h-auto object-cover opacity-80"
        />
      </div>
    </section>
  );
}

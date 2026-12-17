import { ViviumLogo } from './ViviumLogo';
import { FOOTER_COLUMNS } from '../data/workshopData';

function SocialIcon({ label, children }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-white text-[#222] hover:bg-[#43644a] hover:border-[#43644a] hover:text-white transition-colors"
    >
      {children}
    </a>
  );
}

function PaymentBadge({ children }) {
  return (
    <span className="inline-flex h-7 min-w-[46px] items-center justify-center rounded-[5px] border border-black/10 bg-white px-2 text-[10px] font-bold tracking-tight shadow-2xs">
      {children}
    </span>
  );
}

export function Footer() {
  return (
    <footer className="bg-white text-[#1a1a1a] pt-16 pb-10 lg:min-h-[529px] lg:pt-20 lg:pb-12 border-t border-black/6">
      <div className="workshop-container">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6 lg:grid-cols-[3.3fr_repeat(4,1fr)] lg:gap-10 pb-8">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-1 space-y-4 pr-4">
            <ViviumLogo />
            <p className="text-[12.5px] leading-[1.65] text-[#5c5c5c] max-w-[380px]">
              Discover artisan stories, new collections, creative workshops and the latest from the
              Vivium community.
            </p>
            <p className="text-[12.5px] leading-[1.65] text-[#5c5c5c] max-w-[380px]">
              Be part of a community that celebrates creativity, culture and craftsmanship.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <SocialIcon label="Twitter">
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.15 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.58 8.58 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="Facebook">
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.3-.13-2.47-.13-2.44 0-4.12 1.49-4.12 4.23v2.37H7.44v3.2h2.76V21h3.3z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="Instagram">
                <svg className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </SocialIcon>
              <SocialIcon label="Community">
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* 4 Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-4">
              <h3 className="text-[12.5px] font-semibold text-[#1a1a1a]">
                {col.heading}
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#5c5c5c]">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#reserve" className="hover:text-[#43644a] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-black/10 pt-6">
          <p className="text-[12px] text-[#666]">Vivium © 2000-2027, All Rights Reserved</p>

          <div className="flex flex-wrap items-center gap-2">
            <PaymentBadge>
              <span className="text-[#1434cb] italic font-extrabold">VISA</span>
            </PaymentBadge>
            <PaymentBadge>
              <span className="inline-flex items-center">
                <span className="h-3.5 w-3.5 rounded-full bg-[#eb001b]" />
                <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#f79e1b]/90" />
              </span>
            </PaymentBadge>
            <PaymentBadge>
              <span className="text-[#253b80] font-extrabold">Pay</span>
              <span className="text-[#179bd7] font-extrabold">Pal</span>
            </PaymentBadge>
            <PaymentBadge>
              <span className="text-[#1a1a1a] font-semibold"> Pay</span>
            </PaymentBadge>
            <PaymentBadge>
              <span className="text-[#4285f4] font-bold">G</span>
              <span className="text-[#3c4043] font-semibold ml-0.5">Pay</span>
            </PaymentBadge>
          </div>
        </div>
      </div>
    </footer>
  );
}

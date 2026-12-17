import { ViviumLogo } from './ViviumLogo';
import { FOOTER_LINKS } from '../data/workshopData';

export function Footer() {
  return (
    <footer className="bg-white text-[#1a1a1a] pt-10 pb-24 lg:py-12 border-t border-black/6">
      <div className="workshop-container">
        <div className="flex flex-col gap-8 pb-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-4">
            <ViviumLogo />
            <p className="text-[13px] leading-[1.65] text-[#5c5c5c] max-w-[380px]">
              Art and craft workshops in Pondicherry on 26 December.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 text-[13px] text-[#5c5c5c]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center hover:text-[#43644a] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="border-t border-black/10 pt-6 text-[12px] text-[#666]">
          © 2026 Vivium Handicraft Pvt Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

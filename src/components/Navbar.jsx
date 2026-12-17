import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ViviumLogo } from './ViviumLogo';
import { NAV_LINKS } from '../data/workshopData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef(null);

  return (
    <header
      className="sticky top-0 z-40 bg-white"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && mobileOpen) {
          setMobileOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="workshop-container flex min-h-16 items-center justify-between gap-4 lg:min-h-[92px]">
        <ViviumLogo />

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-[30px] text-base font-medium text-[#43644a]"
        >
          {NAV_LINKS.map((item) => (
            <a key={item.label} href={item.href} className="transition-colors hover:text-[#2c4532]">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          ref={menuButton}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="-mr-1 inline-flex h-11 w-11 lg:hidden items-center justify-center rounded-lg text-[#222] hover:bg-black/5"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="workshop-mobile-nav"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        id="workshop-mobile-nav"
        aria-label="Primary"
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-y border-black/8 bg-white px-6 py-4 shadow-sm lg:hidden"
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium text-[#333] hover:bg-black/5"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

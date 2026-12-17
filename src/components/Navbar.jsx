import { useRef, useState } from 'react';
import { Search, ShoppingCart, User, ChevronDown, Menu, X } from 'lucide-react';
import { ViviumLogo } from './ViviumLogo';
import { NAV_LINKS } from '../data/workshopData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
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
      <div className="workshop-container lg:py-[22px] xl:pb-[50px] xl:pt-[43px]">
        {/* Top Row */}
        <div className="flex min-h-16 items-center justify-between gap-4 lg:min-h-0 lg:h-12">
          <ViviumLogo />

          {/* Search Pill */}
          <div className="hidden lg:flex min-w-0 flex-1">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#767680]" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search for products..."
                aria-label="Search for products"
                className="w-full rounded-full border border-transparent bg-[#ededed] py-2 pl-10 pr-4 text-base lg:h-12 text-[#1a1a1a] placeholder:text-[#626262] focus:border-[#43644a] focus:bg-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-5">
            <a
              href="#reserve"
              className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium text-[#43644a] hover:text-[#2f4935] transition-colors"
            >
              <ShoppingCart className="h-[18px] w-[18px] stroke-[1.75] lg:h-7 lg:w-7" />
              <span>Cart</span>
            </a>
            <a
              href="#reserve"
              className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium text-[#43644a] hover:text-[#2f4935] transition-colors"
            >
              <User className="h-[18px] w-[18px] stroke-[1.75] lg:h-7 lg:w-7" />
              <span>Sign in</span>
            </a>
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
        </div>

        {/* Category Sub-nav */}
        <nav
          aria-label="Primary categories"
          className="hidden lg:flex items-center justify-center gap-4 mt-4 text-sm leading-6 whitespace-nowrap xl:mt-[30px] xl:gap-[30px] xl:text-base font-medium text-[#43644a]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.label === 'Workshops' ? '#how-your-day-goes' : '#reserve'}
              className={`inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-[#2c4532] ${
                item.active ? 'text-[#2c4532] font-semibold' : ''
              }`}
            >
              <span>{item.label}</span>
              {item.hasDropdown && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
            </a>
          ))}
        </nav>
      </div>

      {/* Mobile Menu */}
        <nav
          id="workshop-mobile-nav"
          aria-label="Primary categories"
          hidden={!mobileOpen}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-y border-black/8 bg-white px-6 py-4 shadow-sm lg:hidden"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#767680]" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search for products..."
              aria-label="Search for products"
              className="w-full rounded-full border border-[#e3e3e6] bg-[#f8f8f9] py-2 pl-10 pr-4 text-base placeholder:text-[#626262] focus:border-[#43644a] focus:outline-none"
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.label === 'Workshops' ? '#how-your-day-goes' : '#reserve'}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium ${
                  item.active ? 'bg-[#43644a]/10 text-[#43644a]' : 'text-[#333] hover:bg-black/5'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
    </header>
  );
}

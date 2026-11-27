import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import type {Language, PortfolioDictionary} from '../data/content';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  copy: PortfolioDictionary['header'];
}

export function Header({language, onLanguageChange, copy}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {href: '#projects', label: copy.nav.projects, soon: true},
    {href: '#about', label: copy.nav.about, soon: false},
    {href: '#credentials', label: copy.nav.credentials, soon: false},
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-[#EAEAEA]">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display text-[15px] font-semibold tracking-[-0.015em] text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-4 rounded-sm"
        >
          {copy.brand}
        </a>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-[13.5px] text-[#666666]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-baseline gap-1.5 py-2 hover:text-[#111111] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-4 rounded-sm"
            >
              <span className="group-hover:underline decoration-[#CFCFCF] underline-offset-4">
                {item.label}
              </span>
              {item.soon && (
                <span className="text-[11px] text-[#8A8A8A] font-normal">
                  {copy.nav.soonBadge}
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle & Beta status */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-md border border-[#EAEAEA] bg-white p-0.5 text-[12px]"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`px-2 py-1 min-h-[28px] rounded-[4px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                language === 'en'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('es')}
              aria-pressed={language === 'es'}
              className={`px-2 py-1 min-h-[28px] rounded-[4px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                language === 'es'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              ES
            </button>
          </div>

          <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#EAEAEA] bg-white text-[12px] text-[#555555] whitespace-nowrap shrink-0">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-soft-pulse"
              aria-hidden="true"
            />
            <span>{copy.status}</span>
          </span>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? copy.menuCloseLabel : copy.menuOpenLabel}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-[#111111] rounded-md hover:bg-black/5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#EAEAEA] bg-[#FAFAFA] px-5 py-4">
          <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex items-center justify-between py-2.5 min-h-[44px] text-[15px] text-[#111111] border-b border-[#EAEAEA]/60 last:border-b-0"
              >
                <span>{item.label}</span>
                {item.soon && (
                  <span className="text-[12px] text-[#777777]">
                    {copy.nav.soonBadge}
                  </span>
                )}
              </a>
            ))}
          </nav>
          <div className="pt-3 mt-2 border-t border-[#EAEAEA] flex items-center justify-between text-[12px] text-[#666666]">
            <span className="inline-flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-soft-pulse"
                aria-hidden="true"
              />
              <span>{copy.status}</span>
            </span>
          </div>
        </div>
      )}
    </header>
  );
}

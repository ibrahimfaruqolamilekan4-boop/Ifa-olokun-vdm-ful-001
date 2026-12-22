import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Biography', href: '#story' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'CIA', href: '#cia' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Gallery', href: '#gallery' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0]/92 dark:bg-[#0A110E]/92 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#1A2420] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E] rounded-sm"
        >
          {portfolioData.hero.brandWordmark}
        </a>

        {/* Zone 2: 5 single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#485952] dark:text-[#B9C4BE]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0D5C3E] dark:hover:text-[#3ECF8E] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#0D5C3E] dark:after:bg-[#3ECF8E] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action CTA on desktop, mobile menu button on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#0D5C3E] dark:bg-[#3ECF8E] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#09452E] dark:hover:bg-[#5AD9A1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] text-[#1A2420] dark:text-[#F4F1EA]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="md:hidden border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-4 py-5 shadow-lg"
        >
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#1A2420] dark:text-[#F4F1EA] hover:bg-[#0D5C3E]/8 dark:hover:bg-[#3ECF8E]/10"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E3DDD0] dark:border-[#1E3328] pt-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] px-4 py-2 text-sm font-medium text-[#1A2420] dark:text-[#F4F1EA] whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-[#E5B869]" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[#0D5C3E]" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-[#0D5C3E] dark:bg-[#3ECF8E] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { id: 'story', label: 'Biography', href: '#story' },
  { id: 'ventures', label: 'Ventures', href: '#ventures' },
  { id: 'cia', label: 'Campus Impact', href: '#cia' },
  { id: 'leadership', label: 'Leadership', href: '#leadership' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
];

export function Navbar({ theme, onToggleTheme, onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const allIds = [...NAV_LINKS.map((link) => link.id), 'contact'];
    const elements = allIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0]/95 dark:bg-[#0A110E]/95 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center rounded-xl font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1A2420] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
        >
          {portfolioData.hero.brandWordmark}
        </a>

        {/* Primary Desktop Links with Active Scroll State */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-[44px] items-center rounded-xl px-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-2 after:left-1 after:right-1 after:h-[2px] after:bg-[#0D5C3E] dark:after:bg-[#3ECF8E] after:transition-transform after:duration-200 after:origin-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E] ${
                  isActive
                    ? 'text-[#0D5C3E] dark:text-[#3ECF8E] font-semibold after:scale-x-100'
                    : 'text-[#41524B] dark:text-[#C3CEC8] hover:text-[#0D5C3E] dark:hover:text-[#3ECF8E] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Zone: Prominent Contact Button + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            aria-current={activeId === 'contact' ? 'location' : undefined}
            className="hidden lg:inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0D5C3E] dark:bg-[#3ECF8E] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#09452E] dark:hover:bg-[#5AD9A1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] text-[#1A2420] dark:text-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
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
          className="lg:hidden border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-4 py-6 shadow-lg"
        >
          <nav aria-label="Mobile Sections" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E] ${
                    isActive
                      ? 'bg-[#0D5C3E]/12 dark:bg-[#3ECF8E]/15 text-[#0D5C3E] dark:text-[#3ECF8E] font-semibold'
                      : 'text-[#1A2420] dark:text-[#F4F1EA] hover:bg-[#0D5C3E]/8 dark:hover:bg-[#3ECF8E]/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              aria-current={activeId === 'contact' ? 'location' : undefined}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#0D5C3E] dark:bg-[#3ECF8E] px-4 text-base font-semibold text-[#FFFDF8] dark:text-[#0A110E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
            >
              Contact
            </a>
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3DDD0] dark:border-[#1E3328] pt-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] px-4 py-2 text-sm font-medium text-[#1A2420] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-[#E5B869]" aria-hidden="true" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[#0D5C3E]" aria-hidden="true" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[#0D5C3E] dark:border-[#3ECF8E] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#0D5C3E] dark:text-[#3ECF8E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
            >
              Book &amp; Reserve
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'Biography', href: '#story' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Campus Impact Alliance', href: '#cia' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Journey', href: '#timeline' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { footer } = portfolioData;

  return (
    <footer className="border-t border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#0A110E] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
              {portfolioData.hero.fullName} ({portfolioData.hero.knownAs})
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#4F6159] dark:text-[#98AAA0]">
              {footer.tagline}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center rounded-xl px-1 text-xs sm:text-sm font-medium text-[#41524B] dark:text-[#C3CEC8] hover:text-[#0D5C3E] dark:hover:text-[#3ECF8E] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Ending Signature in Capital Letters + Back to Top */}
        <div className="mt-8 flex flex-col items-center gap-4 border-t border-[#E3DDD0] dark:border-[#1E3328] pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-wider text-[#0D5C3E] dark:text-[#3ECF8E]">
              {footer.endingName}
            </p>
            <p className="mt-2 font-mono text-xs text-[#4F6159] dark:text-[#98AAA0] tabular-nums">
              © {year} {portfolioData.hero.fullName} · Management: {portfolioData.contact.managementPhone}
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#111B16] px-5 py-2.5 text-sm font-semibold text-[#1A2420] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
          >
            <ArrowUp className="h-4 w-4 text-[#0D5C3E] dark:text-[#3ECF8E]" aria-hidden="true" />
            <span>Back to Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

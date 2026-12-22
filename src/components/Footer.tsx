import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'Biography', href: '#story' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'CIA', href: '#cia' },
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
            <p className="mt-1 text-xs sm:text-sm text-[#5F7169] dark:text-[#8FA197]">
              {footer.tagline}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs sm:text-sm font-medium text-[#485952] dark:text-[#B9C4BE] hover:text-[#0D5C3E] dark:hover:text-[#3ECF8E] whitespace-nowrap"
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
            <p className="mt-1.5 font-mono text-xs text-[#5F7169] dark:text-[#8FA197] tabular-nums">
              © {year} {portfolioData.hero.fullName} · Management: {portfolioData.contact.managementPhone}
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#111B16] px-4 py-2 text-xs font-semibold text-[#1A2420] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#0D5C3E] dark:text-[#3ECF8E]" />
            <span>Back to Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

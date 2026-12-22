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

        {/* Ending Signature in Capital Letters */}
        <div className="mt-8 border-t border-[#E3DDD0] dark:border-[#1E3328] pt-8 text-center">
          <p className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-wider text-[#0D5C3E] dark:text-[#3ECF8E]">
            {footer.endingName}
          </p>
          <p className="mt-2 font-mono text-xs text-[#5F7169] dark:text-[#8FA197] tabular-nums">
            © {year} {portfolioData.hero.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}

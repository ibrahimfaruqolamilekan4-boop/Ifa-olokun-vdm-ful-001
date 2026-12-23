import { useState } from 'react';
import { Building2, CalendarCheck, Check, Copy, Phone, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface VenturesSectionProps {
  onOpenBooking: (optionId?: string) => void;
}

export function VenturesSection({ onOpenBooking }: VenturesSectionProps) {
  const { ventures, contact } = portfolioData;
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.managementPhone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="ventures"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] py-16 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
            {ventures.sectionLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
            {ventures.heading}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[#41524B] dark:text-[#C3CEC8]">
            {ventures.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {ventures.items.map((venture) => {
            const hasImage = !failedImages[venture.id];
            const FallbackIcon = venture.id === 'hospitality' ? Building2 : Sparkles;

            return (
              <article
                key={venture.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16]"
              >
                <div className="relative aspect-[4/4] sm:aspect-[4/3] w-full overflow-hidden border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#0A110E]">
                  {hasImage ? (
                    <img
                      src={venture.imageSrc}
                      alt={venture.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [venture.id]: true }))
                      }
                      className={`h-full w-full object-cover ${venture.objectPosition ?? 'object-center'}`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D5C3E]/20 to-transparent p-8 text-center">
                      <FallbackIcon className="h-10 w-10 text-[#3ECF8E]" aria-hidden="true" />
                      <p className="mt-3 font-display text-xl font-semibold text-[#F4F1EA]">
                        {venture.category}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="font-semibold text-[#0D5C3E] dark:text-[#3ECF8E]">
                        {venture.category}
                      </span>
                      <span aria-hidden="true" className="text-[#4F6159] dark:text-[#98AAA0]">
                        ·
                      </span>
                      <span className="text-[#8A580F] dark:text-[#E5B869]">{venture.role}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-[26px] font-semibold leading-snug text-[#1A2420] dark:text-[#F4F1EA]">
                      {venture.title}
                    </h3>

                    <p className="mt-3 max-w-[65ch] text-sm sm:text-base leading-relaxed text-[#41524B] dark:text-[#C3CEC8]">
                      {venture.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E3DDD0] dark:border-[#1E3328] pt-6">
                    <ul className="space-y-2 text-sm text-[#41524B] dark:text-[#C3CEC8] list-disc pl-5">
                      {venture.highlights.map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onOpenBooking(venture.bookingOptionId)}
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#0D5C3E]/35 dark:border-[#3ECF8E]/35 bg-[#0D5C3E]/8 dark:bg-[#3ECF8E]/10 px-5 py-2.5 text-sm font-semibold text-[#0D5C3E] dark:text-[#3ECF8E] whitespace-nowrap transition-colors hover:bg-[#0D5C3E] hover:text-[#FFFDF8] dark:hover:bg-[#3ECF8E] dark:hover:text-[#0A110E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Reserve / Inquire</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Management Bookings & Reservations Callout */}
        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#8A580F] dark:text-[#E5B869]">
              Bookings &amp; Reservations
            </p>
            <p className="mt-1 text-sm sm:text-base text-[#1A2420] dark:text-[#F4F1EA]">
              {contact.bookingsLabel}{' '}
              <span className="font-mono font-semibold text-[#0D5C3E] dark:text-[#3ECF8E] tabular-nums">
                {contact.managementPhone}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-transparent px-4 py-2.5 text-sm font-medium text-[#41524B] dark:text-[#C3CEC8] whitespace-nowrap hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#0D5C3E] dark:text-[#3ECF8E]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Number</span>
                </>
              )}
            </button>

            <a
              href={`tel:${contact.managementPhone}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-4 py-2.5 text-sm font-semibold text-[#1A2420] dark:text-[#F4F1EA] whitespace-nowrap hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
            >
              <Phone className="h-4 w-4 text-[#0D5C3E] dark:text-[#3ECF8E]" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0D5C3E] dark:bg-[#3ECF8E] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap transition-colors hover:bg-[#09452E] dark:hover:bg-[#5AD9A1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Booking</span>
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

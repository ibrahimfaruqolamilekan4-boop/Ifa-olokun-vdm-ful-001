import { useState } from 'react';
import { Building2, Phone, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function VenturesSection() {
  const { ventures, contact } = portfolioData;
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="ventures"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
            {ventures.sectionLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
            {ventures.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#485952] dark:text-[#B9C4BE]">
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
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16]"
              >
                <div className="relative aspect-[4/4] sm:aspect-[4/3] w-full overflow-hidden border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#0A110E]">
                  {hasImage ? (
                    <img
                      src={venture.imageSrc}
                      alt={venture.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [venture.id]: true }))
                      }
                      className={`h-full w-full object-cover ${venture.objectPosition ?? 'object-center'}`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D5C3E]/20 to-transparent p-8 text-center">
                      <FallbackIcon className="h-10 w-10 text-[#3ECF8E]" />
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
                      <span aria-hidden="true" className="text-[#5F7169] dark:text-[#8FA197]">
                        ·
                      </span>
                      <span className="text-[#A66E1B] dark:text-[#E5B869]">{venture.role}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-[26px] font-semibold leading-snug text-[#1A2420] dark:text-[#F4F1EA]">
                      {venture.title}
                    </h3>

                    <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#485952] dark:text-[#B9C4BE]">
                      {venture.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[#E3DDD0] dark:border-[#1E3328] pt-5 text-sm text-[#485952] dark:text-[#B9C4BE] list-disc pl-5">
                    {venture.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Management Bookings & Reservations Callout */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#A66E1B] dark:text-[#E5B869]">
              Bookings &amp; Reservations
            </p>
            <p className="mt-1 text-sm sm:text-base text-[#1A2420] dark:text-[#F4F1EA]">
              {contact.bookingsLabel}{' '}
              <span className="font-mono font-semibold text-[#0D5C3E] dark:text-[#3ECF8E] tabular-nums">
                {contact.managementPhone}
              </span>
            </p>
          </div>
          <a
            href={`tel:${contact.managementPhone}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0D5C3E] dark:bg-[#3ECF8E] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0 transition-colors hover:bg-[#09452E] dark:hover:bg-[#5AD9A1]"
          >
            <Phone className="h-4 w-4" />
            <span>Call {contact.managementPhone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

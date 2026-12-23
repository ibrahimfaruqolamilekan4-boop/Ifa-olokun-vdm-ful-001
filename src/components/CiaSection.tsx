import { useState } from 'react';
import { ArrowDownRight, MessageCircle, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface CiaSectionProps {
  onOpenBooking: (optionId?: string) => void;
}

export function CiaSection({ onOpenBooking }: CiaSectionProps) {
  const { cia } = portfolioData;
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="cia"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#F3EEE2] dark:bg-[#0E1713] py-16 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Campus Impact Alliance Overview, Interventions & Clear CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
                {cia.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
                {cia.name}
              </h2>
              <p className="mt-2 font-mono text-xs sm:text-sm text-[#8A580F] dark:text-[#E5B869]">
                {cia.subtitle}
              </p>
              <p className="mt-4 max-w-[65ch] text-base leading-[1.72] text-[#41524B] dark:text-[#C3CEC8]">
                {cia.intro}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {cia.interventions.map((item) => (
                <div
                  key={item.order}
                  className="rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6"
                >
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                    <span className="font-mono text-sm text-[#0D5C3E] dark:text-[#3ECF8E] mr-2 tabular-nums">
                      {item.order}.
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-sm sm:text-base leading-relaxed text-[#41524B] dark:text-[#C3CEC8]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Prominent Dual CTAs for Students & Sponsors */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking('cia-partnership')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0D5C3E] dark:bg-[#3ECF8E] px-6 py-3 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap transition-colors hover:bg-[#09452E] dark:hover:bg-[#5AD9A1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Support Campus Impact Alliance</span>
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0D5C3E] dark:border-[#3ECF8E] bg-[#FFFDF8] dark:bg-[#111B16] px-6 py-3 text-sm font-semibold text-[#0D5C3E] dark:text-[#3ECF8E] whitespace-nowrap transition-colors hover:bg-[#0D5C3E]/8 dark:hover:bg-[#3ECF8E]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
              >
                <span>Get Involved</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Official Appointment Feature Image */}
          <div className="flex lg:col-span-5">
            <div className="relative min-h-[344px] w-full overflow-hidden rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16]">
              {!imageFailed ? (
                <img
                  src={cia.imageSrc}
                  alt={cia.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D5C3E]/15 to-transparent p-8 text-center">
                  <Users className="h-10 w-10 text-[#0D5C3E] dark:text-[#3ECF8E]" aria-hidden="true" />
                  <p className="mt-3 font-display text-xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                    {cia.name}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A110E]/90 via-[#0A110E]/50 to-transparent p-6">
                <p className="font-display text-base font-medium text-[#F4F1EA]">
                  {cia.name}
                </p>
                <p className="mt-1 font-mono text-xs text-[#E5B869]">
                  {cia.imageCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

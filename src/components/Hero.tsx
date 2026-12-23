import { useState } from 'react';
import { ArrowDownRight, CalendarCheck, MessageCircle, Moon, Sun, User } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { CountUp } from './CountUp';

interface HeroProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenBooking: (optionId?: string) => void;
}

export function Hero({ theme, onToggleTheme, onOpenBooking }: HeroProps) {
  const { hero, contact } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const activePortrait = hero.portraits[activeIndex];

  return (
    <section
      id="top"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: IFA OLOKUN Focal Point, Legal Name, Roles & Introduction */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs sm:text-sm">
                <span className="font-semibold text-[#8A580F] dark:text-[#E5B869]">
                  Olokun · VDM · 001
                </span>
                <span aria-hidden="true" className="text-[#4F6159] dark:text-[#98AAA0]">
                  ·
                </span>
                <span className="text-[#41524B] dark:text-[#C3CEC8]">{hero.location}</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.6rem,5.4vw,4.5rem)] font-semibold leading-[1.04] tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
                IFA OLOKUN
                <span className="mt-2 block text-[clamp(1.25rem,2.4vw,1.9rem)] font-medium tracking-normal text-[#0D5C3E] dark:text-[#3ECF8E]">
                  {hero.fullName}
                </span>
              </h1>

              <p className="mt-4 max-w-[65ch] text-sm sm:text-base font-medium leading-relaxed text-[#8A580F] dark:text-[#E5B869]">
                {hero.roles}
              </p>

              <p className="mt-4 max-w-[65ch] text-base sm:text-[17px] leading-[1.72] text-[#41524B] dark:text-[#C3CEC8]">
                {hero.intro}
              </p>
            </div>

            {/* Action Buttons: WhatsApp First, then Bookings, Bio & Theme Toggle */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={contact.managementWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0D5C3E] dark:bg-[#3ECF8E] px-6 py-3 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#09452E] dark:hover:bg-[#5AD9A1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Management</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenBooking('amsterdam-lounge')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0D5C3E] dark:border-[#3ECF8E] bg-[#FFFDF8] dark:bg-[#111B16] px-5 py-3 text-sm font-semibold text-[#0D5C3E] dark:text-[#3ECF8E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0D5C3E]/8 dark:hover:bg-[#3ECF8E]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book &amp; Reserve</span>
              </button>

              <a
                href="#story"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] px-5 py-3 text-sm font-semibold text-[#1A2420] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
              >
                <span>Read Biography</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-transparent px-4 py-3 text-sm font-medium text-[#41524B] dark:text-[#C3CEC8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0D5C3E] hover:text-[#1A2420] dark:hover:border-[#3ECF8E] dark:hover:text-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-[#E5B869]" aria-hidden="true" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[#0D5C3E]" aria-hidden="true" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive Portrait Switcher */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3 lg:col-span-5"
          >
            <div className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[432px] lg:flex-1 w-full overflow-hidden rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16]">
              {!failedImages[activePortrait.id] ? (
                <img
                  key={activePortrait.id}
                  src={activePortrait.src}
                  alt={activePortrait.alt}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activePortrait.id]: true }))
                  }
                  className="h-full w-full object-cover object-top transition-opacity duration-300"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D5C3E]/15 to-transparent p-8 text-center">
                  <User className="h-12 w-12 text-[#0D5C3E] dark:text-[#3ECF8E]" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                    {hero.fullName}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#8A580F] dark:text-[#E5B869]">
                    {hero.knownAs}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A110E]/90 via-[#0A110E]/50 to-transparent p-5">
                <p className="font-display text-base font-medium text-[#F4F1EA]">
                  {activePortrait.caption}
                </p>
                <p className="mt-1 font-mono text-xs text-[#E5B869]">{hero.location}</p>
              </div>
            </div>

            {/* 4 Signature Portrait Switcher Controls (44px+ touch targets) */}
            <div
              role="group"
              aria-label="Switch featured portrait"
              className="grid grid-cols-2 gap-2 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-2 sm:grid-cols-4"
            >
              {hero.portraits.map((portrait, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={portrait.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E] ${
                      isSelected
                        ? 'bg-[#0D5C3E] dark:bg-[#3ECF8E] text-[#FFFDF8] dark:text-[#0A110E]'
                        : 'text-[#41524B] dark:text-[#C3CEC8] hover:bg-[#FAF7F0] dark:hover:bg-[#0A110E]'
                    }`}
                  >
                    <img
                      src={portrait.src}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 rounded-full object-cover object-top shrink-0"
                    />
                    <span className="truncate">{portrait.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* 4-Column Highlights Strip Underneath with Subtle Count-Up */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#E3DDD0] dark:border-[#1E3328] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {hero.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6"
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-[#0D5C3E] dark:text-[#3ECF8E] tabular-nums">
                <CountUp value={item.value} />
              </p>
              <p className="mt-2 text-sm font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4F6159] dark:text-[#98AAA0]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

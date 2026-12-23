import { useState } from 'react';
import { ArrowDownRight, CalendarCheck, Moon, Sun, User } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenBooking: (optionId?: string) => void;
}

export function Hero({ theme, onToggleTheme, onOpenBooking }: HeroProps) {
  const { hero } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const activePortrait = hero.portraits[activeIndex];

  return (
    <section
      id="top"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Name, Roles & Introduction */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs sm:text-sm">
                <span className="font-semibold text-[#A66E1B] dark:text-[#E5B869]">
                  {hero.knownAs}
                </span>
                <span aria-hidden="true" className="text-[#5F7169] dark:text-[#8FA197]">
                  ·
                </span>
                <span className="text-[#485952] dark:text-[#B9C4BE]">{hero.location}</span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold leading-[1.07] tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
                {hero.fullName}
                <span className="mt-1.5 block text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
                  ({hero.knownAs})
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-base font-medium leading-relaxed text-[#A66E1B] dark:text-[#E5B869]">
                {hero.roles}
              </p>

              <p className="mt-5 max-w-2xl text-base sm:text-[17px] leading-[1.75] text-[#485952] dark:text-[#B9C4BE]">
                {hero.intro}
              </p>
            </div>

            {/* Action Buttons & Theme Switcher */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenBooking('amsterdam-lounge')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0D5C3E] dark:bg-[#3ECF8E] px-6 py-3 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#09452E] dark:hover:bg-[#5AD9A1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Book &amp; Reserve</span>
              </button>

              <a
                href="#story"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] px-6 py-3 text-sm font-semibold text-[#1A2420] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
              >
                <span>Read Biography</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-transparent px-4 py-3 text-sm font-medium text-[#485952] dark:text-[#B9C4BE] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0D5C3E] hover:text-[#1A2420] dark:hover:border-[#3ECF8E] dark:hover:text-[#F4F1EA]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-[#E5B869]" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[#0D5C3E]" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3-Portrait Switcher */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3 lg:col-span-5"
          >
            <div className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[430px] lg:flex-1 w-full overflow-hidden rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16]">
              {!failedImages[activePortrait.id] ? (
                <img
                  key={activePortrait.id}
                  src={activePortrait.src}
                  alt={activePortrait.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activePortrait.id]: true }))
                  }
                  className="h-full w-full object-cover object-top transition-opacity duration-300"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D5C3E]/15 to-transparent p-8 text-center">
                  <User className="h-12 w-12 text-[#0D5C3E] dark:text-[#3ECF8E]" />
                  <p className="mt-4 font-display text-xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                    {hero.fullName}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#A66E1B] dark:text-[#E5B869]">
                    {hero.knownAs}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A110E]/88 via-[#0A110E]/45 to-transparent p-5">
                <p className="font-display text-base font-medium text-[#F4F1EA]">
                  {activePortrait.caption}
                </p>
                <p className="mt-0.5 font-mono text-xs text-[#E5B869]">{hero.location}</p>
              </div>
            </div>

            {/* Signature Portrait Switcher Controls */}
            <div
              role="group"
              aria-label="Switch featured portrait"
              className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-1.5 sm:grid-cols-4"
            >
              {hero.portraits.map((portrait, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={portrait.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-[#0D5C3E] dark:bg-[#3ECF8E] text-[#FFFDF8] dark:text-[#0A110E]'
                        : 'text-[#485952] dark:text-[#B9C4BE] hover:bg-[#FAF7F0] dark:hover:bg-[#0A110E]'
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

        {/* 4-Column Highlights Strip Underneath */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#E3DDD0] dark:border-[#1E3328] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {hero.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-5"
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-[#0D5C3E] dark:text-[#3ECF8E] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-[#5F7169] dark:text-[#8FA197]">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

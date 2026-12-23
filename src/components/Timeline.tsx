import { useState } from 'react';
import { portfolioData, type MilestoneEra } from '../data/portfolioData';
import { Reveal } from './Reveal';

type EraFilter = 'All' | MilestoneEra;

const ERA_FILTERS: EraFilter[] = ['All', 'Early Roots', 'Education', 'Ventures & Impact'];

export function Timeline() {
  const [selectedEra, setSelectedEra] = useState<EraFilter>('All');
  const { timeline } = portfolioData;

  const milestones =
    selectedEra === 'All'
      ? timeline.milestones
      : timeline.milestones.filter((m) => m.era === selectedEra);

  return (
    <section
      id="timeline"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#F3EEE2] dark:bg-[#0E1713] py-16 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
              Life Milestones
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
              {timeline.heading}
            </h2>
            <p className="mt-3 max-w-[65ch] text-base text-[#41524B] dark:text-[#C3CEC8]">{timeline.intro}</p>
          </div>

          <div
            role="tablist"
            aria-label="Filter journey milestones"
            className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-2"
          >
            {ERA_FILTERS.map((era) => {
              const isActive = selectedEra === era;
              return (
                <button
                  key={era}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedEra(era)}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E] ${
                    isActive
                      ? 'bg-[#0D5C3E] dark:bg-[#3ECF8E] text-[#FFFDF8] dark:text-[#0A110E]'
                      : 'text-[#41524B] dark:text-[#C3CEC8] hover:text-[#1A2420] dark:hover:text-[#F4F1EA]'
                  }`}
                >
                  {era}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Vertical Spine */}
        <div className="relative mt-12 space-y-6 before:absolute before:left-5 before:top-3 before:bottom-3 before:w-px before:bg-[#E3DDD0] dark:before:bg-[#1E3328] sm:before:left-6">
          {milestones.map((item) => (
            <article key={item.order} className="relative pl-14 sm:pl-16">
              <span
                aria-hidden="true"
                className="absolute left-0 top-5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] font-mono text-xs sm:text-sm font-semibold text-[#0D5C3E] dark:text-[#3ECF8E] tabular-nums"
              >
                {item.order}
              </span>

              <div className="rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <div className="flex flex-wrap items-center gap-2 text-[#4F6159] dark:text-[#98AAA0]">
                    <span className="font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
                      {item.era}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>
                  <span className="font-medium text-[#8A580F] dark:text-[#E5B869] tabular-nums">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                  {item.title}
                </h3>

                <p className="mt-2 max-w-[65ch] text-sm sm:text-base leading-relaxed text-[#41524B] dark:text-[#C3CEC8]">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

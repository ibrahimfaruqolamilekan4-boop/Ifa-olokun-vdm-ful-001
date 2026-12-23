import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function About() {
  const { biography } = portfolioData;

  return (
    <section
      id="story"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#F3EEE2] dark:bg-[#0E1713] py-16 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading, Sanctuary Portrait & Inclusive Philosophy Quote */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
                {biography.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
                {biography.heading}
              </h2>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16]">
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E]">
                <img
                  src={biography.imageSrc}
                  alt={biography.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="px-5 py-3 font-mono text-xs text-[#A66E1B] dark:text-[#E5B869]">
                {biography.imageCaption}
              </figcaption>
            </figure>

            <figure className="rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6 sm:p-7">
              <blockquote className="font-display text-lg sm:text-xl italic leading-relaxed text-[#1A2420] dark:text-[#F4F1EA]">
                “{biography.quote}”
              </blockquote>
              <figcaption className="mt-4 font-mono text-xs text-[#A66E1B] dark:text-[#E5B869]">
                — {biography.quoteAttribution}
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Early Life, Education & Spirituality */}
          <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
            <div className="space-y-5 text-base sm:text-[17px] leading-[1.78] text-[#485952] dark:text-[#B9C4BE]">
              {biography.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Spirituality & Personal Philosophy */}
            <div className="rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6 sm:p-7">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                {biography.spiritualityTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#485952] dark:text-[#B9C4BE]">
                {biography.spiritualityParagraph}
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

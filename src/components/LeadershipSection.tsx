import { GraduationCap, HeartHandshake, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

const ICONS = {
  tuition: GraduationCap,
  welfare: HeartHandshake,
  mediation: ShieldCheck,
} as const;

export function LeadershipSection() {
  const { leadership } = portfolioData;

  return (
    <section
      id="leadership"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] py-16 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
            {leadership.sectionLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
            {leadership.heading}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[#41524B] dark:text-[#C3CEC8]">
            {leadership.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {leadership.pillars.map((pillar) => {
            const Icon = ICONS[pillar.id as keyof typeof ICONS] ?? ShieldCheck;
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] text-[#0D5C3E] dark:text-[#3ECF8E]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#8A580F] dark:text-[#E5B869]">
                      {pillar.statLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#41524B] dark:text-[#C3CEC8]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Visual Proof: Official Appointments & Justice Advocacy */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {leadership.proofPhotos.map((photo) => (
            <figure
              key={photo.id}
              className="group overflow-hidden rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="p-4 sm:p-6">
                <p className="font-mono text-xs font-semibold text-[#8A580F] dark:text-[#E5B869]">
                  {photo.label}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#41524B] dark:text-[#C3CEC8]">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

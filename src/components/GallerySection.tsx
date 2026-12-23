import { useCallback, useEffect, useMemo, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { portfolioData, type GalleryFilterGroup } from '../data/portfolioData';
import { Reveal } from './Reveal';

type GalleryFilter = 'All' | GalleryFilterGroup;

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Campus & Leadership',
  'Heritage & Spiritual',
  'Hospitality & Lounge',
  'Lifestyle & Travel',
];

export function GallerySection() {
  const { gallery } = portfolioData;
  const [selectedFilter, setSelectedFilter] = useState<GalleryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems = useMemo(() => {
    if (selectedFilter === 'All') return gallery.items;
    return gallery.items.filter((item) => item.filterGroup === selectedFilter);
  }, [gallery.items, selectedFilter]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const handleFilterChange = (filter: GalleryFilter) => {
    setSelectedFilter(filter);
    setActiveIndex(null);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, goPrev, goNext]);

  return (
    <section
      id="gallery"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] py-16 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
              Visual Archive
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
              {gallery.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#485952] dark:text-[#B9C4BE]">
              {gallery.intro}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery photos by theme"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-1.5"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#0D5C3E] dark:bg-[#3ECF8E] text-[#FFFDF8] dark:text-[#0A110E]'
                      : 'text-[#485952] dark:text-[#B9C4BE] hover:text-[#1A2420] dark:hover:text-[#F4F1EA]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[#E3DDD0] dark:border-[#1E3328] pt-5">
          <p className="font-mono text-xs text-[#5F7169] dark:text-[#8FA197] tabular-nums">
            Showing {visibleItems.length} of {gallery.items.length} photographs
          </p>
          <p className="font-mono text-xs text-[#A66E1B] dark:text-[#E5B869]">
            Tap any photo to zoom
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, idx) => {
            const hasImage = !failedImages[item.id];
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Inspect gallery item: ${item.title}`}
                  className="flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0D5C3E] dark:focus-visible:ring-[#3ECF8E]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E]">
                    {hasImage ? (
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className={`h-full w-full object-cover ${item.objectPosition ?? 'object-top'} transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                        <Camera className="h-9 w-9 text-[#0D5C3E] dark:text-[#3ECF8E]" />
                        <p className="mt-3 font-display text-lg font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                          {item.title}
                        </p>
                      </div>
                    )}

                    {hasImage && (
                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A110E]/70 text-[#F4F1EA] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <p className="font-mono text-xs text-[#0D5C3E] dark:text-[#3ECF8E]">
                      {item.category}
                    </p>

                    <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#1A2420] dark:text-[#F4F1EA]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#485952] dark:text-[#B9C4BE]">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </Reveal>

      {/* Lightbox Modal with Previous / Next Controls & Counter */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A110E]/90 p-4 sm:p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E3DDD0] dark:border-[#1E3328] px-6 py-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#0D5C3E] dark:text-[#3ECF8E]">
                  <span>{activeItem.category}</span>
                  <span aria-hidden="true" className="text-[#5F7169] dark:text-[#8FA197]">
                    ·
                  </span>
                  <span className="tabular-nums text-[#A66E1B] dark:text-[#E5B869]">
                    {activeIndex + 1} / {visibleItems.length}
                  </span>
                </div>
                <h3
                  id="gallery-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]"
                >
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] text-[#1A2420] dark:text-[#F4F1EA] hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex max-h-[65vh] w-full items-center justify-center bg-[#0A110E]">
              {!failedImages[activeItem.id] && (
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto object-contain"
                />
              )}

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0A110E]/75 text-[#F4F1EA] border border-[#F4F1EA]/20 hover:bg-[#0D5C3E] transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0A110E]/75 text-[#F4F1EA] border border-[#F4F1EA]/20 hover:bg-[#0D5C3E] transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="text-sm leading-relaxed text-[#485952] dark:text-[#B9C4BE]">
                {activeItem.caption}
              </p>
              {visibleItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] px-3 text-xs font-medium text-[#1A2420] dark:text-[#F4F1EA] hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] px-3 text-xs font-medium text-[#1A2420] dark:text-[#F4F1EA] hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

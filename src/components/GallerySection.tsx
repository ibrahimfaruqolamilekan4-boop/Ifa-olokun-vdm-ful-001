import { useEffect, useState } from 'react';
import { Camera, Expand, X } from 'lucide-react';
import { portfolioData, type GalleryItem } from '../data/portfolioData';

export function GallerySection() {
  const { gallery } = portfolioData;
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem]);

  return (
    <section
      id="gallery"
      className="border-b border-[#E3DDD0] dark:border-[#1E3328] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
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

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.items.map((item) => {
            const hasImage = Boolean(item.src) && !failedImages[item.id];
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16]"
              >
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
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
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A110E]/88 p-4 sm:p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E3DDD0] dark:border-[#1E3328] px-6 py-4">
              <div>
                <h3
                  id="gallery-modal-title"
                  className="font-display text-xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]"
                >
                  {activeItem.title}
                </h3>
                <p className="font-mono text-xs text-[#0D5C3E] dark:text-[#3ECF8E]">
                  {activeItem.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close photo preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] text-[#1A2420] dark:text-[#F4F1EA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeItem.src && !failedImages[activeItem.id] && (
              <div className="flex max-h-[68vh] w-full items-center justify-center bg-[#0A110E]">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>
            )}

            <div className="p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-[#485952] dark:text-[#B9C4BE]">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

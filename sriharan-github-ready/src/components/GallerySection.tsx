import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Film, Camera, Sparkles, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/portfolioData';
import { FadeUp, TextReveal } from './MotionPrimitives';
import { CINEMATIC_EASE } from './motionConfig';

type FilterOption = 'All' | GalleryCategory;

const FILTERS: FilterOption[] = [
  'All',
  'Photography',
  'Videography',
  'Creative Moments',
];

const CATEGORY_ICONS = {
  Photography: Camera,
  Videography: Film,
  'Creative Moments': Sparkles,
} as const;

export function GallerySection() {
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const currentIndex = useMemo(() => {
    if (!selectedItem) return -1;
    return filteredItems.findIndex((item) => item.id === selectedItem.id);
  }, [filteredItems, selectedItem]);

  const openLightbox = (item: GalleryItem) => {
    setSelectedItem(item);
  };

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setSelectedItem(null);
  }, []);

  const navigateLightbox = useCallback(
    (direction: -1 | 1) => {
      if (filteredItems.length === 0 || currentIndex === -1) return;
      const nextIndex =
        (currentIndex + direction + filteredItems.length) % filteredItems.length;
      setSelectedItem(filteredItems[nextIndex]);
    },
    [filteredItems, currentIndex]
  );

  // Sync React selectedItem state with native <dialog>.showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedItem && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedItem]);

  // Light-dismiss fallback for browsers without native `closedby="any"` support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedItem(null);
    };
    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const inner = dialog.querySelector('[data-lightbox-surface]');
        if (!inner) return false;
        const r = inner.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };

      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          closeLightbox();
        }
      };

      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [closeLightbox]);

  // Arrow-key navigation inside open lightbox
  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateLightbox(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem, navigateLightbox]);

  return (
    <section id="gallery" tabIndex={-1} className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <FadeUp>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-[#2563EB] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                04 / Visual Archive
              </span>
            </FadeUp>
            <TextReveal
              as="h2"
              text="PHOTOGRAPHY & VIDEOGRAPHY"
              className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B0B0D] sm:text-5xl"
            />
            <FadeUp delay={0.1}>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500 sm:text-base">
                Monochrome stillness transforming into colour on hover. Currently curated
                with replaceable sample frames until my own photographs and reels are
                uploaded.
              </p>
            </FadeUp>
          </div>

          {/* Category Filter Pills */}
          <FadeUp delay={0.15}>
            <div
              role="group"
              aria-label="Filter gallery by category"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-200/80 bg-[#FAF9F5] p-1.5"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isActive}
                    className={`relative rounded-xl px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                      isActive ? 'text-white' : 'text-zinc-600 hover:text-[#0B0B0D]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="galleryFilterPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#0B0B0D] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </FadeUp>
        </div>

        {/* Masonry Gallery */}
        <motion.div
          layout={!prefersReduced}
          className="mt-14 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const CategoryIcon = CATEGORY_ICONS[item.category];
              return (
                <motion.figure
                  key={item.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: CINEMATIC_EASE,
                  }}
                  className="break-inside-avoid"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(item)}
                    data-cursor="view"
                    aria-label={`Open ${item.title} (${item.category}) in lightbox`}
                    className="group relative block w-full overflow-hidden rounded-[1.75rem] border border-zinc-200/80 bg-[#FAF9F5] text-left shadow-[0_10px_30px_rgba(11,11,13,0.04)] transition-all duration-500 hover:border-zinc-300 hover:shadow-[0_24px_54px_rgba(11,11,13,0.12)]"
                  >
                    <div className={`relative w-full overflow-hidden bg-zinc-200 ${item.aspectClass}`}>
                      <img
                        src={item.imageUrl}
                        alt={`${item.title} — ${item.caption}`}
                        loading="lazy"
                        width={item.width}
                        height={item.height}
                        className="h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-106 group-hover:grayscale-0"
                      />

                      {/* Subtle top-right expand affordance */}
                      <span
                        aria-hidden="true"
                        className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#0B0B0D]/45 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100"
                      >
                        <Expand className="h-4 w-4" />
                      </span>

                      {/* Bottom Scrim & Metadata */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0D]/80 via-[#0B0B0D]/35 to-transparent p-6 pt-16 text-white">
                        <div className="flex items-center gap-2 text-[11px] font-mono tracking-wider text-white/80 uppercase">
                          <CategoryIcon className="h-3.5 w-3.5 text-[#60A5FA]" />
                          <span>{item.category}</span>
                        </div>
                        <figcaption className="mt-1.5 font-display text-xl font-semibold tracking-tight text-white">
                          {item.title}
                        </figcaption>
                        <p className="mt-1 line-clamp-2 text-xs text-white/75">
                          {item.location}
                        </p>
                      </div>
                    </div>
                  </button>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Native Top-Layer Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        className="lightbox-dialog"
      >
        {selectedItem && (
          <div className="flex min-h-full w-full items-center justify-center p-4 sm:p-8">
            <div
              data-lightbox-surface
              className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/15 bg-[#121215] text-white shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] tracking-wider text-[#93C5FD] uppercase">
                    {selectedItem.category}
                  </span>
                  <span className="hidden font-mono text-xs text-zinc-400 sm:inline">
                    {selectedItem.meta}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    aria-label="Previous image"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    aria-label="Next image"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    autoFocus
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B0B0D] transition-transform hover:scale-105"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Main Lightbox Frame */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex items-center justify-center bg-black/50 p-4 sm:p-6 lg:col-span-8">
                  <img
                    src={selectedItem.imageUrl}
                    alt={`${selectedItem.title} — ${selectedItem.caption}`}
                    fetchPriority="low"
                    className="max-h-[68dvh] w-auto rounded-2xl object-contain"
                  />
                </div>

                {/* Details Sidebar */}
                <div className="flex flex-col justify-between border-t border-white/10 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                      {selectedItem.location}
                    </p>
                    <h1
                      id="lightbox-title"
                      className="mt-2 font-display text-2xl font-bold tracking-tight text-white"
                    >
                      {selectedItem.title}
                    </h1>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                      {selectedItem.caption}
                    </p>
                  </div>

                  <div className="mt-8 space-y-4 border-t border-white/10 pt-5">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span>Capture Info</span>
                      <span className="font-mono text-zinc-200">{selectedItem.meta}</span>
                    </div>
                    <p className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-zinc-400">
                      Sample Placeholder: {selectedItem.isPlaceholderNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

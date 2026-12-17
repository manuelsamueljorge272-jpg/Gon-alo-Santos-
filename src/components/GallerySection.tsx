import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItem } from '../config/barbershopConfig';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  items: GalleryItem[];
}

type CategoryFilter = 'todos' | 'cortes' | 'espaco' | 'identidade';

const FILTERS: { key: CategoryFilter; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'cortes', label: 'Cortes & Barba' },
  { key: 'espaco', label: 'O Espaço' },
  { key: 'identidade', label: 'Identidade' },
];

const CATEGORY_LABELS: Record<GalleryItem['category'], string> = {
  cortes: 'Cortes & Barba',
  espaco: 'O Espaço',
  identidade: 'Identidade',
};

export function GallerySection({ items }: GallerySectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('todos');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'todos'
      ? items
      : items.filter((item) => item.category === filter);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    activeIndex !== null && visibleItems[activeIndex]
      ? visibleItems[activeIndex]
      : null;

  return (
    <section
      id="galeria"
      className="py-20 lg:py-28 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A04A]">
              GALERIA DE TRABALHOS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] [text-wrap:balance]">
              TRABALHOS REAIS E O NOSSO ESPAÇO.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar galeria por categoria"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#151515] border border-white/10 rounded-sm self-start lg:self-auto"
          >
            {FILTERS.map((tab) => {
              const isActive = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setFilter(tab.key);
                    setActiveIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium tracking-wide rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A] ${
                    isActive
                      ? 'bg-[#C9A04A] text-[#080808] font-semibold'
                      : 'text-[#A5A5A5] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => {
            const isHeroTile = filter === 'todos' && idx === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ampliar fotografia: ${item.title}`}
                className={`group relative overflow-hidden rounded-sm border border-white/10 bg-[#151515] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A] ${
                  isHeroTile
                    ? 'sm:col-span-2 lg:col-span-2 aspect-[16/10]'
                    : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={item.src}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />

                {/* Contrast scrim + Hover reveal */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200"
                />

                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-sm bg-[#080808]/75 border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  <Expand className="w-4 h-4 text-[#C9A04A]" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col gap-1">
                  <span className="text-[11px] font-medium tracking-[0.14em] text-[#C9A04A] uppercase">
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D0D0D0] line-clamp-1">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="flex items-center justify-between gap-4">
              <div className="text-xs text-[#A5A5A5] tabular-nums">
                <span>{CATEGORY_LABELS[activeItem.category]}</span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>
                  {activeIndex + 1} / {visibleItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fechar ampliação"
                className="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#151515] border border-white/15 text-white hover:border-[#C9A04A] hover:text-[#C9A04A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Frame */}
            <div className="relative bg-[#101010] border border-white/10 rounded-sm overflow-hidden flex items-center justify-center min-h-[45vh] max-h-[75vh]">
              <SafeImage
                src={activeItem.src}
                alt={activeItem.title}
                loading="eager"
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Fotografia anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#080808]/80 border border-white/15 text-white hover:border-[#C9A04A] hover:text-[#C9A04A] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A]"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Fotografia seguinte"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#080808]/80 border border-white/15 text-white hover:border-[#C9A04A] hover:text-[#C9A04A] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A]"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-white">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#A5A5A5]">{activeItem.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

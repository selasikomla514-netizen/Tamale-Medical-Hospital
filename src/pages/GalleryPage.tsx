import React, { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { SiteImage } from '../components/SiteImage';
import { RevealSection } from '../components/RevealSection';

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const publishedItems = useMemo(
    () => GALLERY_ITEMS.filter((item) => item.published),
    []
  );

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return publishedItems;
    return publishedItems.filter((item) => item.category === selectedCategory);
  }, [publishedItems, selectedCategory]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#092B4C] text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 anim-hero-heading">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C9A45C]">
            Facility Photography
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            SavanaCare Hospital Gallery
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            Explore our reception, outpatient suites, maternity wing, laboratory, diagnostic imaging, pharmacy, and acute care facilities in Tamale.
          </p>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#092B4C]">
              Filter by Facility Category
            </h2>
            <span className="text-xs text-slate-600 tabular-nums">
              {filteredItems.length} {filteredItems.length === 1 ? 'image' : 'images'}
            </span>
          </div>

          <div
            role="group"
            aria-label="Gallery categories"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1261A0] text-white shadow-xs'
                      : 'bg-white text-[#092B4C] border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Staggered Image Grid */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <RevealSection key={`${selectedCategory}-${item.id}`} variant="fade-up" delayMs={(idx % 3) * 80}>
                <article className="group h-full rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Expand ${item.title}`}
                    className="relative aspect-[4/3] w-full bg-[#F4F7FA] overflow-hidden cursor-pointer block text-left"
                  >
                    <SiteImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#092B4C]/85 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded opacity-90 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View</span>
                    </span>
                  </button>

                  <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#159A9C]">
                        {item.category}
                      </p>
                      <h3 className="text-base font-bold text-[#092B4C] mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed pt-1">
                      {item.caption}
                    </p>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Fade + Scale Animation */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
          className="fixed inset-0 z-50 bg-[#092B4C]/92 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>

          {filteredItems.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                )
              }
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
          )}

          <div
            key={activeItem.id}
            className="max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-2xl anim-lightbox-enter"
          >
            <div className="aspect-[16/10] bg-[#092B4C]">
              <SiteImage
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#159A9C]">
                  {activeItem.category}
                </p>
                <h3 className="text-lg font-bold text-[#092B4C]">{activeItem.title}</h3>
                <p className="text-xs text-[#333333] mt-0.5">{activeItem.caption}</p>
              </div>
              <span className="text-xs font-semibold text-slate-500 tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>

          {filteredItems.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
              }
              aria-label="Next image"
              className="absolute right-3 sm:right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

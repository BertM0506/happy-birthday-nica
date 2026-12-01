import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import SmartPhoto from './SmartPhoto';

export default function AboutHerGallery() {
  const { chapter, title, subtitle, photos } = SITE_CONFIG.aboutHer;
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  const selectedPhoto = activeIndex !== null ? photos[activeIndex] : null;

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="tentang-dirimu"
      className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      {/* Editorial Section Header */}
      <div className="reveal-section text-center max-w-2xl mx-auto mb-14 sm:mb-18">
        <span className="text-[11px] tracking-[0.3em] uppercase text-champagne font-semibold">
          {chapter}
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl text-velvet mt-2 font-medium tracking-tight">
          {title}
        </h2>
        <div className="w-16 h-px bg-champagne/50 mx-auto my-5" />
        <p className="text-sm sm:text-base text-taupe leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Editorial Lookbook Grid (Photos 1 - 4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8 items-start">
        {photos.map((photo, index) => {
          const isHovered = hoveredId === photo.id;
          // Staggered editorial vertical rhythm on desktop
          const staggerOffset = index % 2 === 1 ? 'lg:mt-10' : '';

          return (
            <article
              key={photo.id}
              className={`reveal-card group relative ${staggerOffset}`}
              onMouseEnter={() => setHoveredId(photo.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="w-full text-left focus:outline-none"
                aria-label={`Buka foto ${photo.title}`}
              >
                {/* Museum-grade cream mat card */}
                <div className="relative bg-white/85 p-3 pb-5 rounded-sm border border-champagne/25 shadow-editorial transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-editorial-lg">
                  <div className="relative overflow-hidden rounded-[2px]">
                    <SmartPhoto
                      fileBase={photo.fileBase}
                      alt={photo.title}
                      focalPoint={photo.focalPoint}
                      className={`${photo.aspectClass} w-full`}
                      imgClassName="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Subtle Glass Overlay Quote on Hover */}
                    <div
                      className={`absolute inset-0 bg-velvet/75 backdrop-blur-[3px] p-5 flex flex-col justify-end transition-opacity duration-400 ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <Heart className="w-4 h-4 text-champagne-light mb-2" strokeWidth={1.6} />
                      <p className="font-serif italic text-ivory text-base leading-relaxed">
                        &ldquo;{photo.quote}&rdquo;
                      </p>
                      <span className="mt-3 text-[10px] tracking-[0.22em] uppercase text-champagne-light">
                        Ketuk untuk memperbesar
                      </span>
                    </div>
                  </div>

                  {/* Card Footer Caption */}
                  <div className="mt-4 px-1">
                    <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-champagne font-medium">
                      <span>{photo.tag}</span>
                      <span>&bull;</span>
                    </div>
                    <h3 className="font-serif text-xl text-velvet mt-1 leading-snug">
                      {photo.title}
                    </h3>
                    {/* Mobile-friendly visible short quote */}
                    <p className="mt-1.5 text-xs text-taupe leading-relaxed line-clamp-2 sm:hidden">
                      &ldquo;{photo.quote}&rdquo;
                    </p>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>

      {/* Lightbox Story Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-velvet-deep/80 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
        >
          <div
            className="relative w-full max-w-3xl bg-ivory border border-champagne/30 rounded-sm shadow-editorial-lg overflow-hidden grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full glass-editorial flex items-center justify-center text-velvet hover:bg-velvet hover:text-ivory transition-colors"
              aria-label="Tutup foto"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-7 bg-alabaster flex items-center justify-center max-h-[65vh] md:max-h-[75vh] overflow-hidden">
              <SmartPhoto
                fileBase={selectedPhoto.fileBase}
                alt={selectedPhoto.title}
                className="w-full h-full min-h-[280px]"
                imgClassName="object-contain max-h-[65vh] md:max-h-[75vh]"
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-ivory">
              <div>
                <span className="text-[11px] tracking-[0.25em] uppercase text-champagne font-semibold">
                  {selectedPhoto.tag}
                </span>
                <h3 className="font-serif text-3xl text-velvet mt-2">
                  {selectedPhoto.title}
                </h3>
                <div className="w-12 h-px bg-champagne/40 my-4" />
                <p className="font-serif italic text-lg text-espresso/90 leading-relaxed">
                  &ldquo;{selectedPhoto.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 mt-6 border-t border-champagne/20">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-taupe hover:text-velvet transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
                <span className="text-xs text-taupe/70">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-taupe hover:text-velvet transition-colors"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

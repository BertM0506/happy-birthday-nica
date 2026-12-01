import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import SmartPhoto from './SmartPhoto';

export default function OurStorySection() {
  const { chapter, title, subtitle, narrative, photos } = SITE_CONFIG.ourStory;
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="cerita-kita"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-gradient-to-b from-alabaster/70 via-rose-blush/25 to-ivory border-y border-champagne/15"
    >
      <div className="max-w-6xl mx-auto">
        {/* Editorial Header */}
        <div className="reveal-section text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <span className="text-[11px] tracking-[0.3em] uppercase text-champagne font-semibold">
            {chapter}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-velvet mt-2 font-medium">
            {title}
          </h2>
          <div className="w-16 h-px bg-champagne/50 mx-auto my-5" />
          <p className="text-sm sm:text-base text-taupe leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Dual Spotlight Memory Cards (Photos 5 & 6) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              className={`reveal-card ${
                idx === 0 ? 'md:col-span-6' : 'md:col-span-6 md:mt-12'
              }`}
            >
              <button
                type="button"
                onClick={() => setSelected(photo)}
                className="group w-full text-left focus:outline-none"
              >
                <div className="relative p-3.5 sm:p-4 bg-white/90 rounded-sm border border-champagne/30 shadow-editorial transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-editorial-lg">
                  {/* Subtle Gold Corner Accents */}
                  <div className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t border-l border-champagne/60" />
                  <div className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b border-r border-champagne/60" />

                  <div className="overflow-hidden rounded-[2px]">
                    <SmartPhoto
                      fileBase={photo.fileBase}
                      alt={photo.title}
                      focalPoint={photo.focalPoint}
                      className={`${photo.aspectClass} max-h-[460px] w-full`}
                      imgClassName="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-5 px-1.5 pb-1">
                    <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.26em] uppercase text-champagne font-semibold">
                      <Sparkles className="w-3 h-3" />
                      {photo.tag}
                    </span>
                    <h3 className="font-serif text-2xl text-velvet mt-1.5">
                      {photo.title}
                    </h3>
                    <p className="text-sm text-taupe leading-relaxed mt-2">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Narrative Gratitude Pull-Quote */}
        <div className="reveal-section mt-14 sm:mt-18 max-w-3xl mx-auto">
          <div className="glass-editorial rounded-sm px-7 py-8 sm:px-12 sm:py-10 text-center shadow-editorial">
            <span className="font-serif text-4xl text-champagne/70 leading-none">
              &ldquo;
            </span>
            <p className="font-serif italic text-xl sm:text-2xl text-velvet/90 leading-relaxed -mt-2">
              {narrative}
            </p>
            <div className="mt-5 flex items-center justify-center gap-3 text-[11px] tracking-[0.28em] uppercase text-champagne">
              <span className="w-8 h-px bg-champagne/50" />
              <span>02 Desember 2026</span>
              <span className="w-8 h-px bg-champagne/50" />
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox for Couple Photo */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-velvet-deep/80 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-2xl w-full bg-ivory border border-champagne/30 rounded-sm overflow-hidden shadow-editorial-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full glass-editorial flex items-center justify-center text-velvet hover:bg-velvet hover:text-ivory transition-colors"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="bg-alabaster max-h-[68vh] flex items-center justify-center overflow-hidden">
              <SmartPhoto
                fileBase={selected.fileBase}
                alt={selected.title}
                className="w-full h-full"
                imgClassName="object-contain max-h-[68vh]"
              />
            </div>
            <div className="p-6 text-center">
              <span className="text-[10px] tracking-[0.26em] uppercase text-champagne font-semibold">
                {selected.tag}
              </span>
              <h3 className="font-serif text-2xl text-velvet mt-1">
                {selected.title}
              </h3>
              <p className="text-sm text-taupe mt-2 max-w-lg mx-auto leading-relaxed">
                {selected.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

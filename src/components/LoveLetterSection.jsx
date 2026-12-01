import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MailOpen } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';

export default function LoveLetterSection() {
  const {
    chapter,
    title,
    dateLabel,
    envelopePrompt,
    salutation,
    paragraphs,
    closing,
    signature,
  } = SITE_CONFIG.loveLetter;

  const [isOpen, setIsOpen] = useState(false);
  const flapRef = useRef(null);
  const letterCardRef = useRef(null);
  const envelopeBoxRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const tl = gsap.timeline();

    if (flapRef.current) {
      tl.to(flapRef.current, {
        rotateX: 180,
        duration: 0.65,
        ease: 'power2.inOut',
      });
    }

    if (envelopeBoxRef.current) {
      tl.to(
        envelopeBoxRef.current,
        { opacity: 0, y: 24, scale: 0.96, duration: 0.45, ease: 'power2.in' },
        0.4
      );
    }

    if (letterCardRef.current) {
      tl.fromTo(
        letterCardRef.current,
        { opacity: 0, y: 36, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' },
        0.55
      );
    }
  }, [isOpen]);

  return (
    <section
      id="surat-cinta"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-velvet text-ivory overflow-hidden"
    >
      {/* Subtle Velvet Radial Ambience */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[420px] opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(212,154,154,0.28) 0%, rgba(197,155,95,0.14) 50%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="reveal-section text-center max-w-xl mx-auto mb-14">
          <span className="text-[11px] tracking-[0.3em] uppercase text-champagne-light font-medium">
            {chapter} &bull; {dateLabel}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-ivory mt-2 font-medium">
            {title}
          </h2>
          <div className="w-16 h-px bg-champagne-light/40 mx-auto my-5" />
        </div>

        {/* Interactive Envelope State */}
        {!isOpen ? (
          <div
            ref={envelopeBoxRef}
            className="max-w-lg mx-auto flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="group relative w-full max-w-[420px] aspect-[1.45/1] bg-gradient-to-br from-[#FBF6EE] to-[#EDE2D4] rounded-sm shadow-editorial-lg border border-champagne/40 p-6 flex flex-col items-center justify-center cursor-pointer transition-transform duration-500 hover:-translate-y-1.5 focus:outline-none"
              style={{ perspective: '900px' }}
              aria-label="Buka Amplop Surat Cinta"
            >
              {/* Top Flap */}
              <div
                ref={flapRef}
                className="absolute top-0 left-0 right-0 h-1/2 origin-top border-b border-champagne/25"
                style={{
                  background:
                    'linear-gradient(180deg, #F5ECE0 0%, #EAE0D1 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 95%)',
                }}
              />

              {/* Diagonal Envelope Fold Lines */}
              <svg
                viewBox="0 0 400 275"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 275 L175 145 M400 275 L225 145"
                  stroke="#C59B5F"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>

              {/* Monogram Wax Seal */}
              <div className="relative z-10 mt-6 w-16 h-16 rounded-full bg-gradient-to-br from-[#9E424D] via-[#7A2B36] to-[#561A22] shadow-lg border border-champagne-light/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 rounded-full border border-champagne-light/45 flex items-center justify-center">
                  <span className="font-script text-2xl text-champagne-light leading-none">
                    N
                  </span>
                </div>
              </div>

              <p className="relative z-10 mt-5 font-serif italic text-velvet text-lg">
                Untuk {SITE_CONFIG.recipientName}
              </p>
              <span className="relative z-10 mt-1.5 inline-flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-taupe group-hover:text-velvet transition-colors">
                <MailOpen className="w-3.5 h-3.5 text-champagne" />
                {envelopePrompt}
              </span>
            </button>
          </div>
        ) : (
          /* Opened Stationery Letter Card */
          <article
            ref={letterCardRef}
            className="relative max-w-3xl mx-auto bg-ivory text-espresso rounded-sm shadow-editorial-lg border border-champagne/40 px-7 py-10 sm:px-14 sm:py-14"
          >
            {/* Subtle Inner Stationery Double Frame */}
            <div className="pointer-events-none absolute inset-3 sm:inset-4 border border-champagne/25 rounded-[2px]" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-champagne/25">
                <span className="font-serif italic text-2xl sm:text-3xl text-velvet">
                  {salutation}
                </span>
                <span className="text-[11px] tracking-[0.25em] uppercase text-champagne font-semibold">
                  {dateLabel}
                </span>
              </div>

              <div className="mt-7 space-y-5 text-[15px] sm:text-base leading-[1.9] text-espresso/90 font-normal">
                {paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 pt-6 border-t border-champagne/25 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs tracking-widest uppercase text-taupe">
                    {closing}
                  </p>
                  <p className="font-script text-3xl sm:text-4xl text-velvet mt-1">
                    {signature}
                  </p>
                </div>
                <span className="font-serif italic text-sm text-champagne">
                  Happy Birthday, Nica &hearts;
                </span>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

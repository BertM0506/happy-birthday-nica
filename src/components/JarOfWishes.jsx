import React, { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';

export default function JarOfWishes() {
  const { chapter, title, subtitle, buttonLabel, counterLabel, wishes } =
    SITE_CONFIG.jarOfWishes;

  const [loveCount, setLoveCount] = useState(() => {
    try {
      const saved = localStorage.getItem('nica_love_counter');
      return saved ? parseInt(saved, 10) : 12;
    } catch {
      return 12;
    }
  });

  const [wishIndex, setWishIndex] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem('nica_love_counter', String(loveCount));
    } catch {
      // Ignore storage quota errors
    }
  }, [loveCount]);

  const handleSendLove = () => {
    setLoveCount((prev) => prev + 1);
    setWishIndex((prev) => (prev + 1) % wishes.length);

    const id = Date.now() + Math.random();
    const offsetX = Math.round((Math.random() - 0.5) * 90);
    setFloatingHearts((prev) => [...prev.slice(-10), { id, offsetX }]);

    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((item) => item.id !== id));
    }, 1100);
  };

  const currentWish = wishes[wishIndex];

  return (
    <section
      id="jar-of-wishes"
      className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-4xl mx-auto"
    >
      <div className="reveal-section text-center max-w-xl mx-auto mb-12">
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

      {/* Glass Jar / Wish Capsule Card */}
      <div className="reveal-card relative glass-editorial rounded-sm p-8 sm:p-12 shadow-editorial text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-blush/50 border border-rose-quartz/40 text-[11px] tracking-[0.2em] uppercase text-velvet font-medium">
          <Sparkles className="w-3.5 h-3.5 text-champagne" />
          <span>{currentWish.category}</span>
        </div>

        <p
          key={wishIndex}
          className="font-serif italic text-xl sm:text-2xl text-velvet mt-6 leading-relaxed min-h-[96px] flex items-center justify-center transition-all duration-500"
        >
          &ldquo;{currentWish.text}&rdquo;
        </p>

        {/* Interactive Heart Trigger & Floating Particles */}
        <div className="relative mt-8 flex flex-col items-center">
          <div className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2">
            {floatingHearts.map((item) => (
              <span
                key={item.id}
                className="absolute animate-heart-rise"
                style={{
                  left: `${item.offsetX}px`,
                }}
              >
                <Heart className="w-4 h-4 fill-rose-quartz text-rose-quartz" />
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSendLove}
            className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-velvet text-ivory text-xs sm:text-sm font-medium tracking-widest uppercase shadow-editorial hover:bg-velvet-deep hover:shadow-gold active:scale-95 transition-all duration-300"
          >
            <Heart
              className="w-4 h-4 text-rose-blush fill-rose-quartz group-hover:scale-125 transition-transform"
              strokeWidth={1.7}
            />
            <span>{buttonLabel}</span>
          </button>

          <p className="mt-4 text-xs tracking-wider uppercase text-taupe">
            {counterLabel}:{' '}
            <span className="font-semibold text-velvet">{loveCount}</span> &hearts;
          </p>
        </div>
      </div>
    </section>
  );
}

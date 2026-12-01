import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CupidHero from './components/CupidHero';
import AboutHerGallery from './components/AboutHerGallery';
import OurStorySection from './components/OurStorySection';
import LoveLetterSection from './components/LoveLetterSection';
import JarOfWishes from './components/JarOfWishes';
import FloatingMusicPlayer from './components/FloatingMusicPlayer';
import { SITE_CONFIG } from './data/content';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [surpriseUnlocked, setSurpriseUnlocked] = useState(false);
  const [musicAutoStartSignal, setMusicAutoStartSignal] = useState(0);
  const mainContentRef = useRef(null);

  const handleSurpriseTriggered = () => {
    setSurpriseUnlocked(true);
    setMusicAutoStartSignal((prev) => prev + 1);
  };

  const handleContinue = () => {
    const target = document.getElementById('tentang-dirimu');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // GSAP ScrollTrigger editorial reveal animations once sections mount
  useEffect(() => {
    if (!surpriseUnlocked || !mainContentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-section').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray('.reveal-card').forEach((el, idx) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: (idx % 4) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, mainContentRef);

    return () => ctx.revert();
  }, [surpriseUnlocked]);

  return (
    <div className="relative min-h-screen bg-ivory text-espresso paper-grain">
      {/* Subtle Top Chapter Navigation after surprise is unlocked */}
      {surpriseUnlocked && (
        <header className="fixed top-4 left-1/2 -translate-x-1/2 z-40 hidden sm:block">
          <nav
            aria-label="Navigasi Kenangan"
            className="glass-editorial rounded-full px-6 py-2 shadow-sm flex items-center gap-6 text-[11px] tracking-[0.22em] uppercase text-taupe"
          >
            <a
              href="#tentang-dirimu"
              className="hover:text-velvet transition-colors"
            >
              Tentang Dirimu
            </a>
            <span className="text-champagne/50">&bull;</span>
            <a
              href="#cerita-kita"
              className="hover:text-velvet transition-colors"
            >
              Cerita Kita
            </a>
            <span className="text-champagne/50">&bull;</span>
            <a
              href="#surat-cinta"
              className="hover:text-velvet transition-colors"
            >
              Surat
            </a>
            <span className="text-champagne/50">&bull;</span>
            <a
              href="#jar-of-wishes"
              className="hover:text-velvet transition-colors"
            >
              Harapan
            </a>
          </nav>
        </header>
      )}

      {/* Hero Section: Cupid's Arrow Surprise */}
      <CupidHero
        isRevealed={surpriseUnlocked}
        onSurpriseTriggered={handleSurpriseTriggered}
        onContinue={handleContinue}
      />

      {/* Main Editorial Story Chapters (Revealed smoothly after Cupid's Arrow hits) */}
      {surpriseUnlocked && (
        <main ref={mainContentRef} className="relative z-20">
          <AboutHerGallery />
          <OurStorySection />
          <LoveLetterSection />
          <JarOfWishes />

          {/* Minimal Editorial Footer */}
          <footer className="border-t border-champagne/20 py-10 px-6 text-center bg-alabaster/50">
            <p className="font-script text-3xl text-velvet">
              {SITE_CONFIG.recipientName}
            </p>
            <p className="text-[11px] tracking-[0.28em] uppercase text-champagne mt-1">
              {SITE_CONFIG.specialDate}
            </p>
            <p className="text-xs text-taupe mt-3">
              {SITE_CONFIG.footerSignature}
            </p>
          </footer>
        </main>
      )}

      {/* Floating Vinyl Mini Music Player */}
      <FloatingMusicPlayer autoStartSignal={musicAutoStartSignal} />
    </div>
  );
}

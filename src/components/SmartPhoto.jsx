import React, { useMemo, useState } from 'react';
import { Camera } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';

/**
 * SmartPhoto mencoba memuat ./images/{fileBase}.{ext} sesuai urutan konfigurasi,
 * mendukung focalPoint agar wajah selalu terbingkai presisi, dan fallback ke placeholder rapi.
 */
export default function SmartPhoto({
  fileBase,
  alt,
  focalPoint = '50% 35%',
  className = '',
  imgClassName = 'object-cover',
}) {
  const candidates = useMemo(() => {
    const ordered = [
      SITE_CONFIG.photoExtension,
      ...SITE_CONFIG.fallbackExtensions.filter(
        (ext) => ext !== SITE_CONFIG.photoExtension
      ),
    ];
    return ordered.map((ext) => `./images/${fileBase}.${ext}`);
  }, [fileBase]);

  const [attemptIndex, setAttemptIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const isExhausted = attemptIndex >= candidates.length;

  if (isExhausted) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-alabaster via-ivory to-rose-blush/50 text-center p-6 border border-champagne/25 ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-champagne/40 flex items-center justify-center mb-3 bg-white/60">
          <Camera className="w-5 h-5 text-champagne" strokeWidth={1.5} />
        </div>
        <p className="font-serif italic text-lg text-velvet">Foto {fileBase}</p>
        <p className="text-xs text-taupe mt-1 tracking-wide">
          Simpan file di{' '}
          <code className="px-1.5 py-0.5 rounded bg-champagne/10 text-velvet">
            public/images/{fileBase}.{SITE_CONFIG.photoExtension}
          </code>
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-alabaster ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-alabaster to-rose-blush/40" />
      )}
      <img
        src={candidates[attemptIndex]}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: focalPoint }}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(false);
          setAttemptIndex((prev) => prev + 1);
        }}
        className={`w-full h-full transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
      />
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';

/**
 * Floating mini vinyl player:
 * - Memutar file lokal public/audio/lagu.mp3 (atau externalUrl dari content.js)
 * - Jika file belum diletakkan, otomatis fallback ke alunan music-box lembut (Web Audio)
 */
export default function FloatingMusicPlayer({ autoStartSignal }) {
  const { localSrc, externalUrl, songTitle, artistLabel, enableMusicBoxFallback } =
    SITE_CONFIG.audio;

  const rawSource = externalUrl?.trim() ? externalUrl.trim() : localSrc;
  const audioSource = encodeURI(rawSource);
  const audioRef = useRef(null);
  const musicBoxTimerRef = useRef(null);
  const audioCtxRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [useFallbackSynth, setUseFallbackSynth] = useState(false);

  // Gentle music-box chord arpeggio fallback (only active if lagu.mp3 is missing)
  const stopMusicBox = () => {
    if (musicBoxTimerRef.current) {
      clearInterval(musicBoxTimerRef.current);
      musicBoxTimerRef.current = null;
    }
  };

  const startMusicBox = () => {
    if (!enableMusicBoxFallback) return;
    stopMusicBox();

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    // Soft romantic Cmaj9 -> Fmaj7 -> Dm9 -> G13 arpeggio notes (Hz)
    const melody = [
      523.25, 659.25, 783.99, 987.77,
      698.46, 880.0, 1046.5, 880.0,
      587.33, 698.46, 880.0, 1046.5,
      587.33, 783.99, 987.77, 783.99,
    ];
    let step = 0;

    const playNote = () => {
      if (!audioCtxRef.current) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(melody[step % melody.length], now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.55);
      step += 1;
    };

    playNote();
    musicBoxTimerRef.current = setInterval(playNote, 720);
  };

  useEffect(() => {
    return () => {
      stopMusicBox();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const startPlayback = async () => {
    if (useFallbackSynth) {
      startMusicBox();
      setIsPlaying(true);
      return;
    }

    const el = audioRef.current;
    if (!el) return;

    try {
      await el.play();
      setIsPlaying(true);
    } catch {
      // File missing or blocked: fallback gently to music-box chimes
      setUseFallbackSynth(true);
      startMusicBox();
      setIsPlaying(true);
    }
  };

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopMusicBox();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  // Trigger automatically when Cupid's Arrow hits the heart
  useEffect(() => {
    if (autoStartSignal > 0) {
      startPlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartSignal]);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <audio
        ref={audioRef}
        src={audioSource}
        loop
        preload="metadata"
        onError={() => setUseFallbackSynth(true)}
      />

      <div className="glass-editorial rounded-full pl-2.5 pr-4 py-2 shadow-editorial flex items-center gap-3 max-w-[260px] sm:max-w-xs transition-all duration-300 hover:shadow-gold">
        {/* Spinning Vinyl Disc */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
          className="relative w-10 h-10 shrink-0 rounded-full flex items-center justify-center focus:outline-none"
        >
          <div
            className={`w-10 h-10 rounded-full bg-velvet border border-champagne/60 flex items-center justify-center shadow-inner ${
              isPlaying ? 'vinyl-spinning' : 'vinyl-paused'
            }`}
          >
            {/* Subtle vinyl grooves */}
            <div className="w-7 h-7 rounded-full border border-champagne/25 flex items-center justify-center">
              <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-champagne-light to-rose-quartz flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-velvet" />
              </div>
            </div>
          </div>
          <span className="absolute inset-0 flex items-center justify-center bg-velvet/35 rounded-full opacity-0 hover:opacity-100 transition-opacity">
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 text-ivory" />
            ) : (
              <Play className="w-3.5 h-3.5 text-ivory ml-0.5" />
            )}
          </span>
        </button>

        {/* Song Info */}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-velvet truncate leading-tight">
            {songTitle}
          </p>
          <p className="text-[10px] text-taupe truncate leading-tight mt-0.5">
            {useFallbackSynth ? 'Alunan Music Box' : artistLabel}
          </p>
        </div>

        {/* Minimalist Soundwave Visualizer + Play/Pause */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
          className="flex items-center gap-2 pl-1 text-velvet hover:text-champagne transition-colors"
        >
          <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
            <span
              className={`w-[2px] h-full bg-champagne rounded-full origin-bottom ${
                isPlaying ? 'wave-bar-1' : 'scale-y-50 opacity-50'
              }`}
            />
            <span
              className={`w-[2px] h-full bg-champagne rounded-full origin-bottom ${
                isPlaying ? 'wave-bar-2' : 'scale-y-75 opacity-50'
              }`}
            />
            <span
              className={`w-[2px] h-full bg-champagne rounded-full origin-bottom ${
                isPlaying ? 'wave-bar-3' : 'scale-y-50 opacity-50'
              }`}
            />
            <span
              className={`w-[2px] h-full bg-champagne rounded-full origin-bottom ${
                isPlaying ? 'wave-bar-4' : 'scale-y-50 opacity-50'
              }`}
            />
          </span>
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}

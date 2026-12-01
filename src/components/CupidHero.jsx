import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, Flame, Mic, MicOff, Sparkles, Wind } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';

const BALLOON_SPECS = [
  { id: 1, left: '7%', delay: 0.1, scale: 0.9, fill: 'rgba(212, 154, 154, 0.28)', stroke: '#C59B5F' },
  { id: 2, left: '19%', delay: 0.35, scale: 0.72, fill: 'rgba(223, 195, 148, 0.25)', stroke: '#C59B5F' },
  { id: 3, left: '78%', delay: 0.2, scale: 0.85, fill: 'rgba(238, 218, 214, 0.45)', stroke: '#D49A9A' },
  { id: 4, left: '89%', delay: 0.45, scale: 0.68, fill: 'rgba(197, 155, 95, 0.2)', stroke: '#C59B5F' },
  { id: 5, left: '50%', delay: 0.55, scale: 0.62, fill: 'rgba(212, 154, 154, 0.22)', stroke: '#DFC394' },
];

export default function CupidHero({ isRevealed, onSurpriseTriggered, onContinue }) {
  const bowStageRef = useRef(null);
  const bowGroupRef = useRef(null);
  const stringPathRef = useRef(null);
  const arrowGroupRef = useRef(null);
  const heartTargetRef = useRef(null);
  const rippleRef = useRef(null);
  const particlesLayerRef = useRef(null);
  const balloonsLayerRef = useRef(null);
  const cakeRevealRef = useRef(null);
  const cakeRef = useRef(null);
  const flamesGroupRef = useRef(null);
  const candleAuraRef = useRef(null);
  const smokeGroupRef = useRef(null);
  const typographyRef = useRef(null);
  const hintRef = useRef(null);

  // aiming -> firing -> impacting -> revealed
  const [phase, setPhase] = useState(isRevealed ? 'revealed' : 'aiming');
  const [pullAmount, setPullAmount] = useState(0);
  const [candlesLit, setCandlesLit] = useState(true);
  const [micActive, setMicActive] = useState(false);
  const [micNotice, setMicNotice] = useState('');

  const dragStateRef = useRef({ active: false, startY: 0, maxPull: 0 });
  const micCleanupRef = useRef(null);

  const particles = useMemo(() => {
    return Array.from({ length: 34 }, (_, idx) => {
      const angle = (idx / 34) * Math.PI * 2 + (idx % 3) * 0.14;
      const spread = 95 + (idx % 5) * 44;
      return {
        id: idx,
        dx: Math.cos(angle) * spread,
        dy: Math.sin(angle) * (spread * 0.65) - 24,
        fallY: 180 + (idx % 6) * 55,
        rotation: (idx % 2 === 0 ? 1 : -1) * (25 + (idx % 4) * 35),
        size: 11 + (idx % 4) * 4,
        color:
          idx % 3 === 0
            ? '#D49A9A'
            : idx % 3 === 1
            ? '#C59B5F'
            : '#E8C5C1',
        isPetal: idx % 2 === 1,
      };
    });
  }, []);

  // Cleanup microphone listener on unmount
  useEffect(() => {
    return () => {
      micCleanupRef.current?.();
    };
  }, []);

  // Sync bowstring & arrow position while dragging
  useEffect(() => {
    if (phase !== 'aiming') return;
    const stringPullY = 420 + pullAmount * 62;
    const tipFlex = pullAmount * 9;

    if (stringPathRef.current) {
      stringPathRef.current.setAttribute(
        'd',
        `M ${156 + tipFlex} 420 Q 260 ${stringPullY + pullAmount * 14} ${364 - tipFlex} 420`
      );
    }
    if (arrowGroupRef.current) {
      gsap.set(arrowGroupRef.current, { y: pullAmount * 62 });
    }
  }, [pullAmount, phase]);

  // Subtle heartbeat on heart target while aiming
  useEffect(() => {
    if (phase !== 'aiming' || !heartTargetRef.current) return;
    const tween = gsap.to(heartTargetRef.current, {
      scale: 1.07,
      transformOrigin: '50% 50%',
      duration: 1.35,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    return () => tween.kill();
  }, [phase]);

  // Animate Stage 2 & 3 right when phase becomes 'revealed'
  useEffect(() => {
    if (phase !== 'revealed') return;

    const tl = gsap.timeline();

    if (balloonsLayerRef.current) {
      const balloons = balloonsLayerRef.current.querySelectorAll('.hero-balloon');
      balloons.forEach((balloon, i) => {
        const spec = BALLOON_SPECS[i];
        gsap.fromTo(
          balloon,
          { y: 130, opacity: 0 },
          {
            y: -14,
            opacity: 1,
            duration: 2.1,
            delay: spec.delay,
            ease: 'power2.out',
            onComplete: () => {
              gsap.to(balloon, {
                y: -28,
                duration: 3.2 + i * 0.4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              });
            },
          }
        );
      });
    }

    if (cakeRef.current) {
      tl.fromTo(
        cakeRef.current,
        { opacity: 0, y: 28, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: 'power3.out' },
        0
      );
    }

    if (typographyRef.current) {
      const items = typographyRef.current.querySelectorAll('.reveal-stagger');
      tl.fromTo(
        items,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
        },
        0.45
      );
    }
  }, [phase]);

  // Blow out virtual candles with smoke wisps
  const blowOutCandles = () => {
    if (!candlesLit) return;
    micCleanupRef.current?.();
    setMicActive(false);
    setMicNotice('');
    setCandlesLit(false);

    if (flamesGroupRef.current) {
      gsap.to(flamesGroupRef.current, {
        opacity: 0,
        scaleY: 0.1,
        transformOrigin: '50% 100%',
        duration: 0.4,
        ease: 'power2.out',
      });
    }

    if (candleAuraRef.current) {
      gsap.to(candleAuraRef.current, {
        opacity: 0.1,
        duration: 0.6,
        ease: 'power2.out',
      });
    }

    if (smokeGroupRef.current) {
      const wisps = smokeGroupRef.current.querySelectorAll('.smoke-wisp');
      wisps.forEach((wisp, idx) => {
        gsap.fromTo(
          wisp,
          { y: 0, opacity: 0, scale: 0.8 },
          {
            y: -26,
            opacity: 0.72,
            scale: 1.15,
            duration: 0.85,
            delay: idx * 0.08,
            ease: 'power1.out',
            onComplete: () => {
              gsap.to(wisp, {
                y: -44,
                opacity: 0,
                duration: 1.25,
                ease: 'sine.inOut',
              });
            },
          }
        );
      });
    }
  };

  const relightCandles = () => {
    setCandlesLit(true);
    if (flamesGroupRef.current) {
      gsap.to(flamesGroupRef.current, {
        opacity: 1,
        scaleY: 1,
        duration: 0.45,
        ease: 'back.out(1.7)',
      });
    }
    if (candleAuraRef.current) {
      gsap.to(candleAuraRef.current, {
        opacity: 1,
        duration: 0.5,
      });
    }
  };

  const toggleMicBlow = async () => {
    if (micActive) {
      micCleanupRef.current?.();
      setMicActive(false);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setMicNotice('Browser belum mendukung mikrofon—klik tombol Tiup Lilin.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      let rafId = null;
      let active = true;
      let sustainFrames = 0;

      const cleanup = () => {
        active = false;
        if (rafId) cancelAnimationFrame(rafId);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close().catch(() => {});
      };
      micCleanupRef.current = cleanup;
      setMicActive(true);
      setMicNotice('Tiup pelan ke arah mikrofon HP/laptop...');

      const monitor = () => {
        if (!active) return;
        analyser.getByteFrequencyData(data);
        // Low-mid breath energy detection
        let sum = 0;
        for (let i = 0; i < 24; i += 1) sum += data[i];
        const avg = sum / 24;

        if (avg > 58) {
          sustainFrames += 1;
          if (sustainFrames >= 5) {
            blowOutCandles();
            return;
          }
        } else {
          sustainFrames = Math.max(0, sustainFrames - 1);
        }
        rafId = requestAnimationFrame(monitor);
      };

      monitor();
    } catch {
      setMicActive(false);
      setMicNotice('Izin mikrofon ditolak—klik tombol Tiup Lilin saja ya.');
    }
  };

  const runImpactSequence = () => {
    setPhase('impacting');
    onSurpriseTriggered?.();

    const tl = gsap.timeline();

    if (rippleRef.current) {
      tl.fromTo(
        rippleRef.current,
        { scale: 0.45, opacity: 0.95, transformOrigin: '50% 50%' },
        { scale: 3.4, opacity: 0, duration: 0.85, ease: 'power2.out' },
        0
      );
    }

    if (heartTargetRef.current) {
      tl.to(
        heartTargetRef.current,
        { scale: 1.5, opacity: 0, duration: 0.35, ease: 'power2.out' },
        0
      );
    }

    if (bowGroupRef.current) {
      tl.to(
        bowGroupRef.current,
        { opacity: 0, y: 24, duration: 0.45, ease: 'power2.in' },
        0.05
      );
    }
    if (arrowGroupRef.current) {
      tl.to(arrowGroupRef.current, { opacity: 0, duration: 0.25 }, 0.08);
    }
    if (hintRef.current) {
      tl.to(hintRef.current, { opacity: 0, y: 10, duration: 0.28 }, 0);
    }

    if (particlesLayerRef.current) {
      const nodes = particlesLayerRef.current.querySelectorAll('.cupid-particle');
      nodes.forEach((node, i) => {
        const p = particles[i];
        gsap.fromTo(
          node,
          { x: 0, y: 0, scale: 0.25, opacity: 0, rotation: 0 },
          {
            x: p.dx,
            y: p.dy,
            scale: 1,
            opacity: 0.95,
            rotation: p.rotation,
            duration: 0.65,
            ease: 'power3.out',
            onComplete: () => {
              gsap.to(node, {
                y: p.dy + p.fallY,
                x: p.dx + (i % 2 === 0 ? 24 : -24),
                rotation: p.rotation * 1.8,
                opacity: 0,
                duration: 3.4 + (i % 4) * 0.45,
                ease: 'sine.inOut',
              });
            },
          }
        );
      });
    }

    if (bowStageRef.current) {
      tl.to(
        bowStageRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.inOut',
          onComplete: () => setPhase('revealed'),
        },
        0.48
      );
    } else {
      setPhase('revealed');
    }
  };

  const fireArrow = (initialPull = 0) => {
    if (phase !== 'aiming') return;
    setPhase('firing');

    const tl = gsap.timeline();

    if (initialPull < 0.35) {
      const state = { t: initialPull };
      tl.to(state, {
        t: 0.92,
        duration: 0.32,
        ease: 'power2.out',
        onUpdate: () => {
          const pullY = 420 + state.t * 62;
          const flex = state.t * 9;
          if (stringPathRef.current) {
            stringPathRef.current.setAttribute(
              'd',
              `M ${156 + flex} 420 Q 260 ${pullY + state.t * 14} ${364 - flex} 420`
            );
          }
          if (arrowGroupRef.current) {
            gsap.set(arrowGroupRef.current, { y: state.t * 62 });
          }
        },
      });
    }

    tl.addLabel('release');
    tl.to(
      {},
      {
        duration: 0.14,
        onStart: () => {
          if (stringPathRef.current) {
            gsap.to(stringPathRef.current, {
              attr: { d: 'M 156 420 Q 260 404 364 420' },
              duration: 0.12,
              ease: 'power2.out',
              onComplete: () => {
                if (stringPathRef.current) {
                  gsap.to(stringPathRef.current, {
                    attr: { d: 'M 156 420 Q 260 420 364 420' },
                    duration: 0.25,
                    ease: 'elastic.out(1.2, 0.4)',
                  });
                }
              },
            });
          }
        },
      },
      'release'
    );

    if (arrowGroupRef.current) {
      tl.to(
        arrowGroupRef.current,
        {
          y: -176,
          duration: 0.34,
          ease: 'power3.in',
          onComplete: runImpactSequence,
        },
        'release'
      );
    } else {
      runImpactSequence();
    }
  };

  const handlePointerDown = (e) => {
    if (phase !== 'aiming') return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragStateRef.current = { active: true, startY: e.clientY, maxPull: 0 };
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.active || phase !== 'aiming') return;
    const delta = Math.max(0, e.clientY - dragStateRef.current.startY);
    const ratio = Math.min(1, delta / 95);
    dragStateRef.current.maxPull = Math.max(dragStateRef.current.maxPull, ratio);
    setPullAmount(ratio);
  };

  const handlePointerUp = () => {
    if (!dragStateRef.current.active || phase !== 'aiming') return;
    const currentPull = pullAmount;
    const wasClick = dragStateRef.current.maxPull < 0.12;
    dragStateRef.current.active = false;

    if (wasClick || currentPull >= 0.22) {
      fireArrow(currentPull);
    } else {
      gsap.to(
        { v: currentPull },
        {
          v: 0,
          duration: 0.28,
          ease: 'power2.out',
          onUpdate: function () {
            setPullAmount(this.targets()[0].v);
          },
        }
      );
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-4 py-12 md:py-16 bg-gradient-to-b from-ivory via-[#FBF7F2] to-alabaster">
      {/* Editorial outer hairline frame */}
      <div className="pointer-events-none fixed inset-3 sm:inset-5 border border-champagne/20 z-10 rounded-sm" />

      {/* Warm atmospheric radial glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(223,195,148,0.28) 0%, rgba(212,154,154,0.16) 45%, transparent 72%)',
        }}
      />

      {/* Persistent Heart & Petal Burst Particle Layer */}
      <div
        ref={particlesLayerRef}
        className="pointer-events-none absolute top-[28%] left-1/2 -translate-x-1/2 w-4 h-4 z-30"
      >
        {particles.map((p) => (
          <div key={p.id} className="cupid-particle absolute top-0 left-0 opacity-0">
            {p.isPetal ? (
              <svg width={p.size} height={p.size} viewBox="0 0 20 20">
                <path
                  d="M10 2 C15 5, 17 12, 10 18 C3 12, 5 5, 10 2 Z"
                  fill={p.color}
                  fillOpacity="0.85"
                />
              </svg>
            ) : (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24">
                <path
                  d="M12 21s-7-4.5-9.2-9C1 8.4 3.4 4.5 7.2 4.5c2 0 3.7 1.1 4.8 2.7 1.1-1.6 2.8-2.7 4.8-2.7 3.8 0 6.2 3.9 4.4 7.5-2.2 4.5-9.2 9-9.2 9z"
                  fill={p.color}
                  fillOpacity="0.9"
                />
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* Floating Pastel/Champagne Balloons (Stage 2) */}
      <div
        ref={balloonsLayerRef}
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700 ${
          phase === 'revealed' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {BALLOON_SPECS.map((b) => (
          <div
            key={b.id}
            className="hero-balloon absolute top-[12%] sm:top-[15%]"
            style={{ left: b.left, transform: `scale(${b.scale})` }}
          >
            <svg width="70" height="140" viewBox="0 0 70 140" fill="none">
              <ellipse
                cx="35"
                cy="42"
                rx="26"
                ry="34"
                fill={b.fill}
                stroke={b.stroke}
                strokeWidth="1"
              />
              <ellipse
                cx="26"
                cy="28"
                rx="6"
                ry="11"
                transform="rotate(-20 26 28)"
                fill="rgba(255,255,255,0.45)"
              />
              <path d="M32 76 L38 76 L35 81 Z" fill={b.stroke} />
              <path
                d="M35 81 Q 30 105, 37 135"
                stroke={b.stroke}
                strokeWidth="0.9"
                strokeOpacity="0.65"
                fill="none"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Top Editorial Eyebrow */}
      <div className="relative z-20 mb-2 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-editorial text-[11px] sm:text-xs tracking-[0.26em] uppercase text-taupe font-medium shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-champagne" />
          {SITE_CONFIG.hero.eyebrow}
        </span>
      </div>

      {/* Interactive Stage: Bow & Heart -> Cake & Typography */}
      <div className="relative z-20 w-full max-w-[520px] flex flex-col items-center">
        {phase !== 'revealed' ? (
          <div ref={bowStageRef} className="relative w-full flex flex-col items-center">
            <svg
              viewBox="0 0 520 520"
              className="w-full max-w-[400px] sm:max-w-[440px] h-auto select-none touch-none"
              aria-label="Busur dan Panah Cupid"
            >
              <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E4CB9E" />
                  <stop offset="50%" stopColor="#C59B5F" />
                  <stop offset="100%" stopColor="#9D7741" />
                </linearGradient>
                <linearGradient id="roseHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F2D7D5" />
                  <stop offset="55%" stopColor="#D49A9A" />
                  <stop offset="100%" stopColor="#A6656C" />
                </linearGradient>
                <radialGradient id="heartGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(212, 154, 154, 0.42)" />
                  <stop offset="100%" stopColor="rgba(212, 154, 154, 0)" />
                </radialGradient>
              </defs>

              <circle cx="260" cy="145" r="78" fill="url(#heartGlow)" />
              <circle
                cx="260"
                cy="145"
                r="58"
                fill="none"
                stroke="#C59B5F"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="3 6"
              />

              <line
                x1="260"
                y1="215"
                x2="260"
                y2="305"
                stroke="#C59B5F"
                strokeOpacity="0.24"
                strokeWidth="1"
                strokeDasharray="4 6"
              />

              <circle
                ref={rippleRef}
                cx="260"
                cy="145"
                r="34"
                fill="none"
                stroke="#C59B5F"
                strokeWidth="2"
                opacity="0"
              />

              <g ref={heartTargetRef}>
                <path
                  d="M260 183 C260 183 212 153 212 124 C212 108 225 96 240 96 C250 96 257 102 260 109 C263 102 270 96 280 96 C295 96 308 108 308 124 C308 153 260 183 260 183 Z"
                  fill="url(#roseHeartGrad)"
                  stroke="#C59B5F"
                  strokeWidth="1.5"
                />
                <path
                  d="M227 118 C227 111 233 107 239 107"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              <g
                ref={bowGroupRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="cursor-grab active:cursor-grabbing"
              >
                <rect x="120" y="340" width="280" height="165" fill="transparent" />

                <path
                  d="M156 420 C178 386, 222 374, 260 374 C298 374, 342 386, 364 420"
                  fill="none"
                  stroke="url(#goldGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M174 415 C195 391, 228 382, 260 382 C292 382, 325 391, 346 415"
                  fill="none"
                  stroke="#DFC394"
                  strokeWidth="1.2"
                  strokeOpacity="0.7"
                />
                <rect
                  x="247"
                  y="369"
                  width="26"
                  height="10"
                  rx="5"
                  fill="#2C161D"
                  stroke="#C59B5F"
                  strokeWidth="1.2"
                />
                <path
                  ref={stringPathRef}
                  d="M 156 420 Q 260 420 364 420"
                  fill="none"
                  stroke="#C59B5F"
                  strokeWidth="1.8"
                />
                <circle cx="156" cy="420" r="4" fill="#C59B5F" />
                <circle cx="364" cy="420" r="4" fill="#C59B5F" />
              </g>

              <g
                ref={arrowGroupRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                className="cursor-pointer"
              >
                <line
                  x1="260"
                  y1="420"
                  x2="260"
                  y2="314"
                  stroke="url(#goldGrad)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M260 296 L252 318 L260 313 L268 318 Z"
                  fill="#D49A9A"
                  stroke="#C59B5F"
                  strokeWidth="1"
                />
                <path d="M260 415 L252 426 L260 422 L268 426 Z" fill="#DFC394" />
                <path d="M260 407 L254 416 L260 413 L266 416 Z" fill="#E8C5C1" />
              </g>
            </svg>

            <div ref={hintRef} className="-mt-6 text-center px-4">
              <button
                type="button"
                onClick={() => fireArrow(0)}
                className="group inline-flex flex-col items-center gap-1.5 text-center focus:outline-none"
              >
                <span className="font-serif italic text-lg sm:text-xl text-velvet group-hover:text-champagne transition-colors">
                  {SITE_CONFIG.hero.bowHint}
                </span>
                <span className="text-[11px] sm:text-xs tracking-wider uppercase text-taupe/80">
                  {SITE_CONFIG.hero.bowSubHint}
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div ref={cakeRevealRef} className="relative w-full flex flex-col items-center pt-1 pb-4">
            {/* 3-Tier Minimalist Cake + Interactive Candle Blow-out */}
            <div ref={cakeRef} className="relative z-20 flex flex-col items-center mb-3">
              <svg
                viewBox="0 0 280 245"
                className="w-48 sm:w-60 h-auto drop-shadow-[0_18px_36px_rgba(44,22,29,0.12)]"
                aria-label="Kue Ulang Tahun 3 Tingkat"
              >
                <defs>
                  <radialGradient id="candleAura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(255, 224, 150, 0.72)" />
                    <stop offset="60%" stopColor="rgba(223, 195, 148, 0.22)" />
                    <stop offset="100%" stopColor="rgba(223, 195, 148, 0)" />
                  </radialGradient>
                  <linearGradient id="cakeStand" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#B88B4E" />
                    <stop offset="50%" stopColor="#E6CE9E" />
                    <stop offset="100%" stopColor="#B88B4E" />
                  </linearGradient>
                </defs>

                <ellipse
                  ref={candleAuraRef}
                  cx="140"
                  cy="46"
                  rx="76"
                  ry="38"
                  fill="url(#candleAura)"
                />

                {/* Smoke wisps (shown when candles blown out) */}
                <g ref={smokeGroupRef}>
                  {[116, 140, 164].map((cx) => (
                    <path
                      key={`smoke-${cx}`}
                      className="smoke-wisp opacity-0"
                      d={`M${cx} 43 Q${cx - 5} 34 ${cx + 2} 25 Q${cx + 6} 18 ${cx - 2} 10`}
                      fill="none"
                      stroke="#9F8E92"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  ))}
                </g>

                {/* Candle bodies */}
                {[116, 140, 164].map((cx) => (
                  <g key={cx}>
                    <rect
                      x={cx - 2.5}
                      y={48}
                      width="5"
                      height="32"
                      rx="2"
                      fill="#FFFDF9"
                      stroke="#C59B5F"
                      strokeWidth="0.9"
                    />
                    <line x1={cx} y1="44" x2={cx} y2="48" stroke="#2A2124" strokeWidth="1.2" />
                  </g>
                ))}

                {/* Candle flames group */}
                <g ref={flamesGroupRef}>
                  {[116, 140, 164].map((cx, idx) => (
                    <g
                      key={`flame-${cx}`}
                      className="animate-flame"
                      style={{ animationDelay: `${idx * 0.28}s` }}
                    >
                      <path
                        d={`M${cx} 28 C${cx + 5} 35, ${cx + 4.5} 43, ${cx} 44 C${cx - 4.5} 43, ${cx - 5} 35, ${cx} 28 Z`}
                        fill="#F6B856"
                      />
                      <path
                        d={`M${cx} 33 C${cx + 2.5} 37, ${cx + 2} 42, ${cx} 43 C${cx - 2} 42, ${cx - 2.5} 37, ${cx} 33 Z`}
                        fill="#FFF6D6"
                      />
                    </g>
                  ))}
                </g>

                <rect
                  x="96"
                  y="80"
                  width="88"
                  height="38"
                  rx="8"
                  fill="#FFFDF9"
                  stroke="#DFC394"
                  strokeWidth="1.4"
                />
                <path
                  d="M96 92 Q107 98 118 92 Q129 98 140 92 Q151 98 162 92 Q173 98 184 92"
                  fill="none"
                  stroke="#D49A9A"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />

                <rect
                  x="72"
                  y="118"
                  width="136"
                  height="44"
                  rx="9"
                  fill="#FBF2EC"
                  stroke="#C59B5F"
                  strokeWidth="1.4"
                />
                <rect x="72" y="153" width="136" height="9" rx="2" fill="#E8C5C1" fillOpacity="0.7" />
                {[92, 116, 140, 164, 188].map((dx) => (
                  <circle key={dx} cx={dx} cy="136" r="2.2" fill="#C59B5F" />
                ))}

                <rect
                  x="48"
                  y="162"
                  width="184"
                  height="52"
                  rx="10"
                  fill="#FFFDF9"
                  stroke="#C59B5F"
                  strokeWidth="1.5"
                />
                <rect x="48" y="203" width="184" height="11" rx="3" fill="#C59B5F" fillOpacity="0.82" />
                {[74, 107, 140, 173, 206].map((dx) => (
                  <circle key={dx} cx={dx} cy="184" r="2.6" fill="#D49A9A" />
                ))}

                <rect x="34" y="214" width="212" height="6" rx="3" fill="url(#cakeStand)" />
                <path d="M126 220 L154 220 L162 234 L118 234 Z" fill="url(#cakeStand)" />
                <rect x="98" y="233" width="84" height="5" rx="2.5" fill="#B88B4E" />
              </svg>

              {/* Interactive Candle Blow Controls */}
              <div className="mt-1 flex flex-col items-center">
                {candlesLit ? (
                  <>
                    <p className="text-[11px] sm:text-xs text-taupe tracking-wide mb-2 text-center">
                      {SITE_CONFIG.hero.blowHint}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={blowOutCandles}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-editorial text-[11px] tracking-[0.18em] uppercase text-velvet font-medium hover:border-champagne hover:shadow-gold transition-all"
                      >
                        <Wind className="w-3.5 h-3.5 text-champagne" />
                        <span>{SITE_CONFIG.hero.blowButton}</span>
                      </button>
                      <button
                        type="button"
                        onClick={toggleMicBlow}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[11px] tracking-[0.15em] uppercase transition-all ${
                          micActive
                            ? 'bg-rose-blush/80 border-rose-quartz text-velvet animate-pulse'
                            : 'glass-editorial text-taupe hover:text-velvet'
                        }`}
                      >
                        {micActive ? (
                          <Mic className="w-3.5 h-3.5 text-velvet" />
                        ) : (
                          <MicOff className="w-3.5 h-3.5 text-champagne" />
                        )}
                        <span>
                          {micActive ? 'Mendengarkan...' : SITE_CONFIG.hero.blowMicButton}
                        </span>
                      </button>
                    </div>
                    {micNotice && (
                      <p className="mt-1.5 text-[11px] text-taupe/90 italic text-center">
                        {micNotice}
                      </p>
                    )}
                  </>
                ) : (
                  <div className="text-center px-3 py-2 rounded-sm glass-editorial max-w-md">
                    <p className="font-serif italic text-sm sm:text-base text-velvet">
                      &ldquo;{SITE_CONFIG.hero.wishGrantedText}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={relightCandles}
                      className="mt-1.5 inline-flex items-center gap-1 text-[10px] tracking-[0.22em] uppercase text-champagne hover:text-velvet transition-colors"
                    >
                      <Flame className="w-3 h-3" />
                      <span>{SITE_CONFIG.hero.relightButton}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div ref={typographyRef} className="text-center max-w-xl mx-auto px-2 mt-1">
              <p className="reveal-stagger font-serif italic text-xl sm:text-2xl text-taupe tracking-wide">
                {SITE_CONFIG.hero.headlinePrefix}
              </p>
              <h1 className="reveal-stagger font-script text-5xl sm:text-7xl text-velvet mt-1 leading-tight drop-shadow-sm">
                {SITE_CONFIG.hero.headlineScript}
              </h1>
              <div className="reveal-stagger w-20 h-px bg-gradient-to-r from-transparent via-champagne to-transparent mx-auto my-3.5" />
              <p className="reveal-stagger text-sm sm:text-base text-taupe leading-relaxed max-w-md mx-auto">
                {SITE_CONFIG.hero.subheadline}
              </p>
              <div className="reveal-stagger mt-6">
                <button
                  type="button"
                  onClick={onContinue}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-velvet text-ivory text-xs sm:text-sm font-medium tracking-widest uppercase shadow-editorial hover:bg-velvet-deep hover:shadow-gold transition-all duration-300"
                >
                  <span>{SITE_CONFIG.hero.ctaButton}</span>
                  <ArrowDown className="w-4 h-4 text-champagne-light group-hover:translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

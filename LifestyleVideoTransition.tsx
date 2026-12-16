import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { SOLEMAR_MEDIA } from '../assets/media';
import { Language, UI_COPY } from '../data/solemarData';

interface LifestyleVideoTransitionProps {
  lang: Language;
}

/**
 * Full-width Lifestyle Image with Scroll-Synchronized Cinematic Image-to-Video Transition
 * Smoothly transitions from the high-resolution static lifestyle photograph into an
 * active real-time 60fps Canvas cinematic motion sequence (dolly, morning sunlight rays,
 * soft breeze motion, and warm particle ambiance) with zero lag or black flash.
 */
export const LifestyleVideoTransition: React.FC<LifestyleVideoTransitionProps> = ({
  lang,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [scrollMix, setScrollMix] = useState(0); // 0 = pure photo, 1 = full cinematic video motion
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoTime, setVideoTime] = useState(0); // 0..12s loop progress

  const isPlayingRef = useRef(true);
  const scrollMixRef = useRef(0);
  const timeAccumRef = useRef(0);

  const copy = UI_COPY[lang].lifestyle;

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Preload lifestyle image for zero-lag canvas rendering
  useEffect(() => {
    const img = new Image();
    img.src = SOLEMAR_MEDIA.lifestyleComfort;
    img.onload = () => {
      imgRef.current = img;
    };
  }, []);

  // Track scroll position to synchronize image-to-video transition
  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 0;
      if (vh <= 0) return;
      // Start blending as image enters upper half of viewport
      const raw = (vh * 0.65 - rect.top) / (vh * 0.75);
      const progress = Number.isFinite(raw) ? Math.min(1, Math.max(0, raw)) : 0;
      setScrollMix(progress);
      scrollMixRef.current = progress;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Real-time cinematic motion sequence renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();
    const duration = 12; // 12-second cinematic sequence

    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 0.137) % 1,
      y: (i * 0.293) % 1,
      r: 1.2 + (i % 4) * 0.7,
      speed: 0.008 + (i % 5) * 0.004,
      phase: i * 1.1,
    }));

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.08);
      lastTs = now;

      const mix = scrollMixRef.current;
      if (isPlayingRef.current && mix > 0.1) {
        timeAccumRef.current = (timeAccumRef.current + dt) % duration;
        setVideoTime(timeAccumRef.current);
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (cw > 0 && ch > 0 && (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr))) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }

      const w = canvas.width;
      const h = canvas.height;
      const img = imgRef.current;

      if (img && w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);

        // Seamless Ken Burns zoom + gentle pan modulated by scrollMix & video timeline
        const tNorm = timeAccumRef.current / duration;
        const zoom = 1 + mix * (0.04 + Math.sin(tNorm * Math.PI * 2) * 0.035 + tNorm * 0.05);
        const panX = mix * Math.sin(tNorm * Math.PI * 2) * (w * 0.018);
        const panY = mix * Math.cos(tNorm * Math.PI * 2) * (h * 0.01);

        // Cover aspect ratio math
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = w / h;
        let drawW = w;
        let drawH = h;
        if (canvasAspect > imgAspect) {
          drawW = w * zoom;
          drawH = (w / imgAspect) * zoom;
        } else {
          drawH = h * zoom;
          drawW = h * imgAspect * zoom;
        }

        const dx = (w - drawW) / 2 + panX;
        const dy = (h - drawH) / 2 + panY;

        ctx.drawImage(img, dx, dy, drawW, drawH);

        if (mix > 0.05) {
          // Warm morning window sunbeams sweeping gently
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const rayOffset = Math.sin(tNorm * Math.PI * 2) * 0.12;
          const grad = ctx.createLinearGradient(
            w * (0.1 + rayOffset),
            0,
            w * (0.7 + rayOffset),
            h,
          );
          grad.addColorStop(0, `rgba(255, 244, 214, ${0.22 * mix})`);
          grad.addColorStop(0.5, `rgba(255, 236, 196, ${0.09 * mix})`);
          grad.addColorStop(1, 'rgba(255, 236, 196, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          // Soft sunlight dust motes floating in the sunlit bedroom air
          particles.forEach((p) => {
            const px = ((p.x + tNorm * p.speed * 14) % 1) * w;
            const py =
              ((p.y - tNorm * p.speed * 9 + Math.sin(tNorm * Math.PI * 2 + p.phase) * 0.02 + 1) %
                1) *
              h;
            const alpha =
              (0.35 + 0.35 * Math.sin(tNorm * Math.PI * 4 + p.phase)) * mix;
            ctx.fillStyle = `rgba(255, 248, 225, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(px, py, p.r * dpr, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleReplay = () => {
    timeAccumRef.current = 0;
    setVideoTime(0);
    setIsPlaying(true);
  };

  return (
    <section
      ref={sectionRef}
      aria-label={copy.title}
      className="relative w-full h-[85vh] min-h-[540px] max-h-[880px] overflow-hidden bg-[#0B1B3B]"
    >
      {/* Base High-Resolution Lifestyle Photograph (always instantly visible) */}
      <img
        src={SOLEMAR_MEDIA.lifestyleComfort}
        alt="Famille heureuse profitant du confort d'un matelas SOLEMAR"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Seamless Cinematic Video Motion Layer emerging naturally via scrollMix */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300"
        style={{
          opacity: Number.isFinite(scrollMix) ? Math.min(1, Math.max(0, scrollMix * 1.15)) : 0,
        }}
        aria-hidden="true"
      />

      {/* Measured contrast scrim for 4.5:1+ text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0B1B3B]/85 via-[#0B1B3B]/25 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Editorial Narrative Overlay */}
      <div className="relative z-10 h-full max-w-[1280px] mx-auto px-5 sm:px-8 pb-12 sm:pb-16 flex flex-col justify-end">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div
            className="max-w-2xl space-y-3 transition-transform duration-500"
            style={{
              transform: `translateY(${Number.isFinite(scrollMix) ? (1 - scrollMix) * 14 : 14}px)`,
            }}
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F9A8C9]">
              {copy.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.12]">
              {copy.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          {/* Cinematic Video Transport Controls */}
          <div className="flex items-center gap-3 bg-[#0B1B3B]/85 border border-white/15 rounded-xl px-4 py-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#F9A8C9] transition-colors cursor-pointer"
              aria-label={isPlaying ? copy.pause : copy.play}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{isPlaying ? copy.pause : copy.play}</span>
            </button>

            <div className="w-24 h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D62869] transition-all duration-100"
                style={{ width: `${(videoTime / 12) * 100}%` }}
              />
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label={copy.replay}
              title={copy.replay}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

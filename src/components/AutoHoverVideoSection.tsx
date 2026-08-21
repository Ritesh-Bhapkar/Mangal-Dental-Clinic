'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

export interface AutoHoverVideoSectionProps {
  id?: string;
  videoFolder: string;
  totalFrames?: number;
  badgeText: string;
  title: string;
  subtitle: string;
  sectionTag?: string;
  sectionTitle?: string;
  sectionDescription?: string;
  badgeColor?: string;
  accentColor?: string;
  autoPlayOnViewport?: boolean;
  className?: string;
}

export const AutoHoverVideoSection: React.FC<AutoHoverVideoSectionProps> = ({
  id,
  videoFolder,
  totalFrames = 300,
  badgeText,
  title,
  subtitle,
  sectionTag,
  sectionTitle,
  sectionDescription,
  badgeColor = '#06b6d4',
  accentColor = '#06b6d4',
  autoPlayOnViewport = true,
  className = '',
}) => {
  const [currentFrame, setCurrentFrame] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const imagesCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const animFrameRef = useRef<number | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  const getFrameUrl = useCallback(
    (frameNum: number) => {
      const padded = String(frameNum).padStart(4, '0');
      return `/videos/${videoFolder}/frame_${padded}.webp`;
    },
    [videoFolder]
  );

  // High-DPI Canvas Rendering
  const drawFrame = useCallback((frameNum: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesCache.current.get(frameNum);
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const w = canvas.clientWidth || 1280;
    const h = canvas.clientHeight || 720;

    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const canvasAspect = w / h;
    const imgAspect = img.naturalWidth / img.naturalHeight;
    let renderW = w;
    let renderH = h;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasAspect > imgAspect) {
      renderW = w;
      renderH = w / imgAspect;
      offsetY = (h - renderH) / 2;
    } else {
      renderH = h;
      renderW = h * imgAspect;
      offsetX = (w - renderW) / 2;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    ctx.restore();
  }, []);

  // Frame Preloading
  useEffect(() => {
    setIsLoaded(false);
    setLoadProgress(0);
    setCurrentFrame(1);
    imagesCache.current.clear();

    let isMounted = true;
    let loaded = 0;

    // Load initial frame immediately
    const firstImg = new Image();
    firstImg.src = getFrameUrl(1);
    firstImg.onload = () => {
      if (!isMounted) return;
      imagesCache.current.set(1, firstImg);
      loaded += 1;
      setLoadProgress(Math.round((loaded / totalFrames) * 100));
      drawFrame(1);
      setIsLoaded(true);

      // Preload subsequent frames
      for (let i = 2; i <= totalFrames; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          if (!isMounted) return;
          imagesCache.current.set(i, img);
          loaded += 1;
          setLoadProgress(Math.round((loaded / totalFrames) * 100));
        };
        img.onerror = () => {
          if (!isMounted) return;
          loaded += 1;
          setLoadProgress(Math.round((loaded / totalFrames) * 100));
        };
      }
    };

    return () => {
      isMounted = false;
    };
  }, [totalFrames, getFrameUrl, drawFrame]);

  // Animation Loop (Runs when isPlaying is true)
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    let lastTime = performance.now();
    const fps = 30;
    const interval = 1000 / fps;

    const loop = (now: number) => {
      const delta = now - lastTime;
      if (delta >= interval) {
        lastTime = now - (delta % interval);
        setCurrentFrame((prev) => {
          const next = prev >= totalFrames ? 1 : prev + 1;
          drawFrame(next);
          return next;
        });
      }
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, totalFrames, drawFrame]);

  // Set Frame Helper
  const setFrame = useCallback(
    (frame: number) => {
      const clamped = Math.max(1, Math.min(totalFrames, Math.round(frame)));
      setCurrentFrame(clamped);
      drawFrame(clamped);
    },
    [totalFrames, drawFrame]
  );

  // 1. Auto-Run on Mouse Hover
  const handleMouseEnter = () => {
    setIsHovered(true);
    setIsPlaying(true); // Automatically starts running when cursor enters!
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    isDraggingRef.current = false;
  };

  // 2. Cursor movement scrubbing
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    if (isDraggingRef.current) {
      setIsPlaying(false);
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const progress = Math.max(0, Math.min(1, x / rect.width));
      const target = 1 + progress * (totalFrames - 1);
      setFrame(target);
    }
  };

  const handleMouseDown = () => {
    isDraggingRef.current = true;
    setIsPlaying(false);
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // 3. Mouse Wheel Scrubber
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsPlaying(false);
    const delta = e.deltaY;
    const step = (delta / 100) * 4;
    setFrame(currentFrame + step);
  };

  // 4. Viewport Intersection Auto-Play
  useEffect(() => {
    if (!autoPlayOnViewport) return;
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsPlaying(true);
        } else {
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [autoPlayOnViewport]);

  // Window Resize sync
  useEffect(() => {
    const handleResize = () => drawFrame(currentFrame);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentFrame, drawFrame]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden font-sans border-t border-slate-800/80 ${className}`}
      aria-label={title}
    >
      {/* Background Ambience Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#06b6d4]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (If provided) */}
        {(sectionTitle || sectionTag) && (
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            {sectionTag && (
              <span className="text-xs font-bold text-[#06b6d4] uppercase tracking-widest bg-[#06b6d4]/10 border border-[#06b6d4]/30 px-3.5 py-1 rounded-full mb-3 inline-block">
                {sectionTag}
              </span>
            )}
            {sectionTitle && (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mt-2">
                {sectionTitle}
              </h2>
            )}
            {sectionDescription && (
              <p className="mt-3 text-sm sm:text-base text-slate-400">
                {sectionDescription}
              </p>
            )}
          </div>
        )}

        {/* 16:9 Video Canvas Screen Container */}
        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onWheel={handleWheel}
          className="relative w-full aspect-video max-h-[720px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 select-none group cursor-ew-resize"
        >
          {/* HTML5 Canvas */}
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover block"
            aria-label={`Frame ${currentFrame} of ${totalFrames}`}
          />

          {/* Initial Loading Screen */}
          {!isLoaded && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm text-white space-y-3">
              <div className="flex items-center space-x-2 text-[#06b6d4]">
                <svg width="24" height="24" className="animate-spin h-6 w-6 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-200">
                  Loading Frame Experience...
                </span>
              </div>
              <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#06b6d4] transition-all duration-150 rounded-full"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Top Brand Pill & Live Frame Indicator */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center space-x-3 bg-slate-950/75 backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/15 shadow-lg text-[11px] sm:text-xs text-white">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold tracking-wider text-slate-200">{badgeText}</span>
            <span className="text-slate-500">|</span>
            <span className="font-mono text-[#06b6d4] font-bold">
              {String(currentFrame).padStart(4, '0')} / {totalFrames}
            </span>
          </div>

          {/* Hover Status Toast */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 hidden sm:flex items-center space-x-2 bg-slate-950/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[11px] text-slate-300">
            <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-[#06b6d4] animate-ping' : 'bg-slate-400'}`} />
            <span>{isPlaying ? 'Auto-Running on Hover' : 'Hover / Scroll to Run'}</span>
          </div>

          {/* Bottom 15% White Gradient Overlay & Typography */}
          <div className="absolute inset-x-0 bottom-0 h-[26%] sm:h-[20%] md:h-[16%] min-h-[110px] bg-gradient-to-t from-white/85 to-transparent z-10 flex flex-col justify-end px-4 sm:px-8 md:px-12 pb-4 sm:pb-5 pointer-events-none">
            <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 drop-shadow-sm">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-700 max-w-2xl">
                  {subtitle}
                </p>
              </div>

              <div className="hidden lg:flex items-center space-x-2 text-slate-800 text-xs font-semibold uppercase tracking-wider bg-white/70 backdrop-blur-sm px-3.5 py-1.5 rounded-md border border-slate-200/60 shadow-sm">
                <svg width="16" height="16" className="w-4 h-4 text-[#06b6d4] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Interactive Scrub Enabled</span>
              </div>
            </div>
          </div>

          {/* Center Play/Pause Overlay Button */}
          <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsPlaying(!isPlaying);
              }}
              className="w-14 h-14 rounded-full bg-slate-950/80 hover:bg-[#06b6d4] text-white hover:text-slate-950 flex items-center justify-center backdrop-blur-md border border-white/20 shadow-2xl transition-all pointer-events-auto transform hover:scale-110"
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? (
                <svg width="24" height="24" className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                <svg width="24" height="24" className="w-6 h-6 ml-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Video Scrubber Control Bar */}
        <div className="mt-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 shadow-xl">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all ${
              isPlaying
                ? 'bg-rose-500 hover:bg-rose-600 text-white'
                : 'bg-[#06b6d4] hover:bg-cyan-400 text-slate-950'
            }`}
          >
            {isPlaying ? (
              <>
                <svg width="16" height="16" className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
                <span>Pause</span>
              </>
            ) : (
              <>
                <svg width="16" height="16" className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span>Play Tour</span>
              </>
            )}
          </button>

          {/* Interactive Scrub Range Slider */}
          <div className="flex-1 w-full flex items-center space-x-3">
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">0001</span>
            <input
              type="range"
              min={1}
              max={totalFrames}
              value={currentFrame}
              onChange={(e) => {
                setIsPlaying(false);
                setFrame(Number(e.target.value));
              }}
              className="flex-1 w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#06b6d4]"
              aria-label="Video Frame Scrubber"
            />
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              {String(totalFrames).padStart(4, '0')}
            </span>
          </div>

          <div className="text-xs text-slate-400 flex items-center space-x-2">
            <span className="px-2.5 py-1 bg-slate-800 rounded-lg text-[11px] font-mono text-[#06b6d4]">
              Hover or Wheel to Scrub
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutoHoverVideoSection;

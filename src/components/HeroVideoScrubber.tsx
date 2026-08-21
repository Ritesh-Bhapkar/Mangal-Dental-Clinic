'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

export interface HeroVideoScrubberProps {
  /** Base path pattern for frames (e.g. "/videos/video_1_frames/frame_") */
  videoFramePath?: string;
  /** Total number of frames in sequence */
  totalFrames?: number;
  /** Title overlay */
  overlayTitle?: string;
  /** Description overlay */
  overlayDescription?: string;
  /** File extension for frames */
  frameExtension?: string;
  /** Zero-padding length for frame filenames */
  padDigits?: number;
  /** Virtual scroll height factor (e.g. "350vh" for smooth scrub pacing) */
  scrollHeight?: string;
  /** Optional extra class name */
  className?: string;
}

const HeroVideoScrubber: React.FC<HeroVideoScrubberProps> = ({
  videoFramePath = '/videos/video_1_frames/frame_',
  totalFrames = 300,
  overlayTitle = 'Mangal Dental - Professional Dental Care',
  overlayDescription = 'Your journey to perfect smiles starts here.',
  frameExtension = '.webp',
  padDigits = 4,
  scrollHeight = '350vh',
  className = '',
}) => {
  // State management
  const [currentFrame, setCurrentFrame] = useState<number>(1);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  // References
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const targetFrameRef = useRef<number>(1);
  const currentRenderedFrameRef = useRef<number>(1);
  const animFrameIdRef = useRef<number | null>(null);

  // Helper to format frame path
  const getFrameUrl = useCallback(
    (frameNum: number) => {
      const paddedNum = String(frameNum).padStart(padDigits, '0');
      return `${videoFramePath}${paddedNum}${frameExtension}`;
    },
    [videoFramePath, padDigits, frameExtension]
  );

  // Render a specific frame onto high-res canvas
  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesCache.current.get(frameIndex);
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Handle high DPI displays
    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;

    const expectedWidth = Math.round(displayWidth * dpr);
    const expectedHeight = Math.round(displayHeight * dpr);

    if (canvas.width !== expectedWidth || canvas.height !== expectedHeight) {
      canvas.width = expectedWidth;
      canvas.height = expectedHeight;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Calculate aspect ratio cover / fill
    const canvasAspect = displayWidth / displayHeight;
    const imageAspect = img.naturalWidth / img.naturalHeight;
    let renderW = displayWidth;
    let renderH = displayHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasAspect > imageAspect) {
      renderW = displayWidth;
      renderH = displayWidth / imageAspect;
      offsetY = (displayHeight - renderH) / 2;
    } else {
      renderH = displayHeight;
      renderW = displayHeight * imageAspect;
      offsetX = (displayWidth - renderW) / 2;
    }

    ctx.clearRect(0, 0, displayWidth, displayHeight);
    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    ctx.restore();

    currentRenderedFrameRef.current = frameIndex;
  }, []);

  // 1. Intersection Observer for Lazy Loading and Performance Optimization
  useEffect(() => {
    const sectionElement = sectionRef.current;
    if (!sectionElement || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        rootMargin: '250px 0px', // Pre-activate slightly before entering viewport
        threshold: 0.01,
      }
    );

    observer.observe(sectionElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  // 2. Intelligent Frame Preloading when in Viewport
  useEffect(() => {
    if (!isVisible) return;

    let isMounted = true;
    let loadedCount = 0;
    const total = totalFrames;

    // Load initial first frame immediately for fast LCP
    const initialImg = new Image();
    initialImg.src = getFrameUrl(1);
    initialImg.onload = () => {
      if (!isMounted) return;
      imagesCache.current.set(1, initialImg);
      loadedCount++;
      setLoadProgress(Math.round((loadedCount / total) * 100));
      renderFrame(1);
      setIsLoaded(true);

      // Preload subsequent frames in priority batches
      preloadRemainingFrames();
    };

    const preloadRemainingFrames = () => {
      for (let i = 2; i <= total; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          if (!isMounted) return;
          imagesCache.current.set(i, img);
          loadedCount++;
          setLoadProgress(Math.round((loadedCount / total) * 100));
        };
        img.onerror = () => {
          if (!isMounted) return;
          loadedCount++;
          setLoadProgress(Math.round((loadedCount / total) * 100));
        };
      }
    };

    return () => {
      isMounted = false;
    };
  }, [isVisible, totalFrames, getFrameUrl, renderFrame]);

  // 3. Smooth Lerp / Animation Frame Loop for Frame Scrubbing
  useEffect(() => {
    const updateLoop = () => {
      const current = currentRenderedFrameRef.current;
      const target = targetFrameRef.current;

      if (Math.abs(target - current) >= 0.05) {
        // Smooth interpolation
        const next = current + (target - current) * 0.25;
        const clampedFrame = Math.max(1, Math.min(totalFrames, Math.round(next)));
        if (clampedFrame !== current) {
          renderFrame(clampedFrame);
          setCurrentFrame(clampedFrame);
        }
      }

      animFrameIdRef.current = requestAnimationFrame(updateLoop);
    };

    animFrameIdRef.current = requestAnimationFrame(updateLoop);

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [totalFrames, renderFrame]);

  // 4. Scroll Listener to Scrub Through Video Frames
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - window.innerHeight;

      if (scrollableDistance <= 0) return;

      // Calculate progress from 0.0 to 1.0 within hero section
      const progress = Math.max(0, Math.min(1, -rect.top / scrollableDistance));
      const targetFrame = Math.max(1, Math.min(totalFrames, 1 + progress * (totalFrames - 1)));

      targetFrameRef.current = targetFrame;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial position sync

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [totalFrames]);

  // 5. Direct Mouse Wheel Event Scrubber for Parallax Feel
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Allows fluid scrubbing when hovering directly over video section
    const delta = e.deltaY;
    const step = (delta / 100) * 4; // 4 frames per standard wheel tick
    const newTarget = Math.max(1, Math.min(totalFrames, targetFrameRef.current + step));
    targetFrameRef.current = newTarget;
  };

  // Re-draw on window resize
  useEffect(() => {
    const handleResize = () => {
      renderFrame(Math.round(targetFrameRef.current));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [renderFrame]);

  return (
    <section
      ref={sectionRef}
      style={{ height: scrollHeight }}
      className={`relative w-full bg-slate-950 ${className}`}
      aria-label="Clinic Walkthrough Hero"
    >
      {/* Sticky Fullscreen / Responsive 16:9 Viewport Container */}
      <div
        onWheel={handleWheel}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-black select-none"
      >
        {/* Responsive 16:9 Aspect Ratio Container filling viewport width */}
        <div className="relative w-full h-full max-h-screen aspect-video flex items-center justify-center">
          {/* Canvas Rendering Plane */}
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover block"
            aria-label={`Frame ${currentFrame} of ${totalFrames} clinic walkthrough`}
          />

          {/* Loading Indicator for initial frame payload */}
          {!isLoaded && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm text-white space-y-4">
              <div className="flex items-center space-x-2">
                <svg
                  className="animate-spin h-6 w-6 text-sky-500"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span className="text-sm font-medium tracking-wider uppercase text-slate-300">
                  Loading Clinic Experience...
                </span>
              </div>
              <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-500 transition-all duration-200 ease-out rounded-full"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Top Brand Pill & Live Progress Indicator */}
          <div className="absolute top-6 left-6 z-10 hidden sm:flex items-center space-x-3 bg-slate-950/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg text-xs tracking-wide text-white">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold tracking-wider text-slate-200">CLINIC TOUR</span>
            <span className="text-slate-400">|</span>
            <span className="font-mono text-slate-300">
              {String(currentFrame).padStart(padDigits, '0')} / {totalFrames}
            </span>
          </div>

          {/* Bottom 15% White Gradient Overlay & Typography */}
          <div className="absolute inset-x-0 bottom-0 h-[22%] sm:h-[18%] md:h-[15%] min-h-[110px] bg-gradient-to-t from-white/85 to-transparent z-10 flex flex-col justify-end px-4 sm:px-8 md:px-12 lg:px-16 pb-4 sm:pb-6 pointer-events-none">
            <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 drop-shadow-sm">
              <div className="space-y-1">
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {overlayTitle}
                </h1>
                <p className="text-xs sm:text-sm md:text-base font-medium text-slate-700 max-w-2xl">
                  {overlayDescription}
                </p>
              </div>

              {/* Clinic Specialty Tag */}
              <div className="hidden lg:flex items-center space-x-2 text-slate-800 text-xs font-semibold uppercase tracking-wider bg-white/60 backdrop-blur-sm px-3.5 py-1.5 rounded-md border border-slate-200/50 shadow-sm">
                <svg
                  className="w-4 h-4 text-sky-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span>State-of-the-Art Facility</span>
              </div>
            </div>
          </div>

          {/* Subtle Animated Scroll Indicator / Arrow */}
          <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none opacity-80 hover:opacity-100 transition-opacity">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-800 drop-shadow-sm mb-0.5">
              Scroll to Explore
            </span>
            <div className="animate-bounce flex flex-col items-center">
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 text-slate-900 drop-shadow"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroVideoScrubber;

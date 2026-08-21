'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import VideoOverlay, { VideoOverlayProps } from './VideoOverlay';

export { VideoOverlay };
export type { VideoOverlayProps };

export interface VideoSection3Props {
  /** Base path pattern for frames (e.g. "/videos/video_3_frames/frame_") */
  videoFramePath?: string;
  /** Total number of frames in sequence */
  totalFrames?: number;
  /** Title / heading overlay text */
  overlayTitle?: string;
  /** Description / subtext overlay text */
  overlayDescription?: string;
  /** File extension for frames (default: ".webp") */
  frameExtension?: string;
  /** Zero-padding length for frame filenames */
  padDigits?: number;
  /** Virtual scroll height factor (e.g. "350vh" for smooth scrub pacing) */
  scrollHeight?: string;
  /** Optional extra class name */
  className?: string;
}

export const VideoSection3: React.FC<VideoSection3Props> = ({
  videoFramePath = '/videos/video_3_frames/frame_',
  totalFrames = 300,
  overlayTitle = 'Professional Clinic Design - Built for Your Comfort',
  overlayDescription = 'Every space designed for your peace of mind.',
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

  // Format frame URL
  const getFrameUrl = useCallback(
    (frameNum: number) => {
      const paddedNum = String(frameNum).padStart(padDigits, '0');
      return `${videoFramePath}${paddedNum}${frameExtension}`;
    },
    [videoFramePath, padDigits, frameExtension]
  );

  // Render specific frame onto High-DPI Canvas
  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesCache.current.get(frameIndex);
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Handle Retina / High-DPI screens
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

    // Aspect-ratio Cover calculation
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

  // 1. Intersection Observer for Lazy Loading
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
        rootMargin: '250px 0px',
        threshold: 0.01,
      }
    );

    observer.observe(sectionElement);
    return () => observer.disconnect();
  }, []);

  // 2. Intelligent Progressive Preloading
  useEffect(() => {
    if (!isVisible) return;

    let isMounted = true;
    let loadedCount = 0;
    const total = totalFrames;

    // Load initial first frame immediately for high LCP performance
    const initialImg = new Image();
    initialImg.src = getFrameUrl(1);
    initialImg.onload = () => {
      if (!isMounted) return;
      imagesCache.current.set(1, initialImg);
      loadedCount++;
      setLoadProgress(Math.round((loadedCount / total) * 100));
      renderFrame(1);
      setIsLoaded(true);

      // Preload subsequent frames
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

  // 3. Smooth Lerp Animation Loop
  useEffect(() => {
    const updateLoop = () => {
      const current = currentRenderedFrameRef.current;
      const target = targetFrameRef.current;

      if (Math.abs(target - current) >= 0.05) {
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

  // 4. Scroll Listener for Native Sticky Progression
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - window.innerHeight;

      if (scrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollableDistance));
      const targetFrame = Math.max(1, Math.min(totalFrames, 1 + progress * (totalFrames - 1)));

      targetFrameRef.current = targetFrame;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [totalFrames]);

  // 5. Mouse Wheel Scrubber
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const delta = e.deltaY;
    const step = (delta / 100) * 4;
    const newTarget = Math.max(1, Math.min(totalFrames, targetFrameRef.current + step));
    targetFrameRef.current = newTarget;
  };

  // Re-render on Resize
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
      className={`relative w-full bg-slate-950 border-t border-slate-800/80 my-0 ${className}`}
      aria-label="Clinic Continuity and Flow Video Section"
    >
      {/* Subtle Glowing Divider Accent Line for Visual Breathing Room */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-30" />

      {/* Sticky Fullscreen 16:9 Viewport Container */}
      <div
        onWheel={handleWheel}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-black select-none"
      >
        <div className="relative w-full h-full max-h-screen aspect-video flex items-center justify-center">
          {/* HTML5 Canvas */}
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover block"
            aria-label={`Frame ${currentFrame} of ${totalFrames} clinic continuity walkthrough`}
          />

          {/* Initial Loading Screen */}
          {!isLoaded && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm text-white space-y-4">
              <div className="flex items-center space-x-2">
                <svg
                  className="animate-spin h-6 w-6 text-cyan-500"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span className="text-sm font-medium tracking-wider uppercase text-slate-300">
                  Loading Clinic Atmosphere...
                </span>
              </div>
              <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-500 transition-all duration-200 ease-out rounded-full"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Top Brand Pill & Live Progress Indicator */}
          <div className="absolute top-6 left-6 z-10 hidden sm:flex items-center space-x-3 bg-slate-950/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg text-xs tracking-wide text-white">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-semibold tracking-wider text-slate-200">CLINIC CONTINUITY</span>
            <span className="text-slate-400">|</span>
            <span className="font-mono text-slate-300">
              {String(currentFrame).padStart(padDigits, '0')} / {totalFrames}
            </span>
          </div>

          {/* Reusable Bottom 15% White Gradient Video Overlay */}
          <VideoOverlay
            text={overlayTitle}
            description={overlayDescription}
            badgeText="Tranquil Environment"
            badgeIcon={
              <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
          />

          {/* Subtle Animated Scroll Indicator / Arrow */}
          <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none opacity-80 hover:opacity-100 transition-opacity">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-800 drop-shadow-sm mb-0.5">
              Scroll to Explore Flow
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

export default VideoSection3;

'use client';

import React, { useState, useEffect, useRef } from 'react';

export interface CinematicVideoSectionProps {
  id?: string;
  videoSrc: string;
  posterSrc?: string;
  sectionNumber: string;
  badgeText: string;
  title: string;
  subtitle: string;
  description?: string;
  featureTag?: string;
  className?: string;
}

export const CinematicVideoSection: React.FC<CinematicVideoSectionProps> = ({
  id,
  videoSrc,
  posterSrc,
  sectionNumber,
  badgeText,
  title,
  subtitle,
  description,
  featureTag = 'State-of-the-Art Experience',
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // IntersectionObserver: Automatically play when 35-50% in viewport, pause when out
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => setIsPlaying(true))
              .catch(() => {
                // Auto-play was prevented (often due to unmuted audio on some browsers)
                video.muted = true;
                setIsMuted(true);
                video.play().then(() => setIsPlaying(true)).catch(() => {});
              });
          }
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      {
        threshold: [0.35, 0.5],
        rootMargin: '0px',
      }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Update progress bar
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id={id}
      className={`py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden font-sans border-t border-slate-800/80 ${className}`}
      aria-label={title}
    >
      {/* Ambient Lighting Mesh Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#06b6d4]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Number & Category */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center space-x-2.5 bg-slate-900/90 border border-[#06b6d4]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#06b6d4] uppercase tracking-widest mb-3 shadow-lg shadow-[#06b6d4]/5">
            <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
            <span>{sectionNumber}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mt-1 leading-tight">
            {badgeText}
          </h2>

          {description && (
            <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Premium 16:9 Cinematic Video Container */}
        <div
          ref={containerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-full aspect-video max-h-[740px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl shadow-black/80 border border-slate-800/90 select-none group"
        >
          {/* HTML5 Native Video Tag with Autoplay + Muted + Playsinline + Loop */}
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            muted={isMuted}
            playsInline
            loop
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-cover block"
          />

          {/* Top Pill: Category Label & Live Status Indicator */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center space-x-3 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/15 shadow-xl text-[11px] sm:text-xs text-white">
            <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span className="font-bold tracking-wider text-slate-200">{badgeText}</span>
            <span className="text-slate-500">|</span>
            <span className="font-mono text-[#06b6d4] font-semibold text-[11px]">
              {isPlaying ? 'PLAYING' : 'PAUSED'}
            </span>
          </div>

          {/* Top Right: Sound Toggle Button */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center space-x-2">
            <button
              type="button"
              onClick={toggleMute}
              className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-slate-950/80 hover:bg-[#06b6d4] text-white hover:text-slate-950 backdrop-blur-md border border-white/15 text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-lg"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? (
                <>
                  <svg width="16" height="16" className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                  <span className="hidden sm:inline">Muted</span>
                </>
              ) : (
                <>
                  <svg width="16" height="16" className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                  <span className="hidden sm:inline">Audio On</span>
                </>
              )}
            </button>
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

              <div className="hidden lg:flex items-center space-x-2 text-slate-800 text-xs font-semibold uppercase tracking-wider bg-white/75 backdrop-blur-sm px-3.5 py-1.5 rounded-md border border-slate-200/60 shadow-sm">
                <svg width="16" height="16" className="w-4 h-4 text-[#06b6d4] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>{featureTag}</span>
              </div>
            </div>
          </div>

          {/* Center Play/Pause Overlay Button (Shows on Hover) */}
          <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <button
              type="button"
              onClick={togglePlay}
              className="w-16 h-16 rounded-full bg-slate-950/80 hover:bg-[#06b6d4] text-white hover:text-slate-950 flex items-center justify-center backdrop-blur-md border border-white/25 shadow-2xl transition-all pointer-events-auto transform hover:scale-110"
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

          {/* Bottom Video Scrub Timeline Bar */}
          <div className="absolute bottom-0 inset-x-0 h-1 bg-slate-950/40 z-20">
            <div
              className="h-full bg-[#06b6d4] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicVideoSection;

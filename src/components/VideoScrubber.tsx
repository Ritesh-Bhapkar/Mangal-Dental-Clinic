import React, { useEffect, useRef, useState, useCallback } from 'react';

export interface VideoScrubberProps {
  /** Video frame folder name, e.g. "video_1_frames" or 1 */
  videoSource?: string | number;
  /** Total number of frames available in the sequence */
  frameCount?: number;
  /** Frame image file prefix (default: "frame_") */
  framePrefix?: string;
  /** Frame image file extension (default: ".webp") */
  frameExtension?: string;
  /** Number of digits to pad frame index with (default: 4 -> "0001") */
  padDigits?: number;
  /** Base path for videos folder (default: "/videos") */
  basePath?: string;
  /** Width of the canvas / container */
  width?: number | string;
  /** Height of the canvas / container */
  height?: number | string;
  /** Auto-preload all frames on mount */
  preloadAll?: boolean;
  /** Enable scrub on user scroll over component */
  enableScrollScrub?: boolean;
  /** Callback fired when current frame updates */
  onFrameChange?: (currentFrame: number, progress: number) => void;
  /** Custom CSS class names */
  className?: string;
}

export const VideoScrubber: React.FC<VideoScrubberProps> = ({
  videoSource = 'video_1_frames',
  frameCount = 300,
  framePrefix = 'frame_',
  frameExtension = '.webp',
  padDigits = 4,
  basePath = '/videos',
  width = '100%',
  height = 'auto',
  preloadAll = true,
  enableScrollScrub = false,
  onFrameChange,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [currentFrame, setCurrentFrame] = useState<number>(1);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const animationFrameRef = useRef<number | null>(null);

  // Normalize folder name
  const folderName =
    typeof videoSource === 'number'
      ? `video_${videoSource}_frames`
      : videoSource;

  // Helper to format frame path
  const getFrameUrl = useCallback(
    (index: number) => {
      const paddedIndex = String(index).padStart(padDigits, '0');
      return `${basePath}/${folderName}/${framePrefix}${paddedIndex}${frameExtension}`;
    },
    [basePath, folderName, framePrefix, padDigits, frameExtension]
  );

  // Draw specific frame onto canvas
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current.get(frameIndex);
    if (img && img.complete && img.naturalWidth > 0) {
      if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    }
  }, []);

  // Preload frames
  useEffect(() => {
    setIsLoading(true);
    setLoadedCount(0);
    imagesRef.current.clear();

    let isMounted = true;
    let loaded = 0;

    const loadSingleImage = (index: number) => {
      const img = new Image();
      img.src = getFrameUrl(index);
      img.onload = () => {
        if (!isMounted) return;
        imagesRef.current.set(index, img);
        loaded += 1;
        setLoadedCount(loaded);

        if (index === 1) {
          drawFrame(1);
        }

        if (loaded >= frameCount) {
          setIsLoading(false);
        }
      };
      img.onerror = () => {
        if (!isMounted) return;
        loaded += 1;
        setLoadedCount(loaded);
        if (loaded >= frameCount) {
          setIsLoading(false);
        }
      };
    };

    if (preloadAll) {
      for (let i = 1; i <= frameCount; i++) {
        loadSingleImage(i);
      }
    } else {
      // Load initial frame only
      loadSingleImage(1);
      setIsLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [frameCount, getFrameUrl, preloadAll, drawFrame]);

  // Handle frame change
  const setFrame = useCallback(
    (frameIndex: number) => {
      const clamped = Math.max(1, Math.min(frameCount, Math.round(frameIndex)));
      setCurrentFrame(clamped);
      drawFrame(clamped);
      if (onFrameChange) {
        onFrameChange(clamped, clamped / frameCount);
      }
    },
    [frameCount, drawFrame, onFrameChange]
  );

  // Play / Pause animation loop
  useEffect(() => {
    if (!isPlaying) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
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
          const next = prev >= frameCount ? 1 : prev + 1;
          drawFrame(next);
          if (onFrameChange) {
            onFrameChange(next, next / frameCount);
          }
          return next;
        });
      }
      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, frameCount, drawFrame, onFrameChange]);

  // Optional mouse wheel / scroll scrub
  useEffect(() => {
    if (!enableScrollScrub) return;
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.sign(e.deltaY);
      setFrame(currentFrame + delta * 2);
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, [enableScrollScrub, currentFrame, setFrame]);

  return (
    <div
      ref={containerRef}
      className={`video-scrubber-container ${className}`}
      style={{
        width,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Canvas Frame Display */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#000',
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />

        {/* Loading Overlay */}
        {isLoading && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#fff',
              gap: '8px',
              fontSize: '14px',
            }}
          >
            <div>Loading frames...</div>
            <div
              style={{
                width: '200px',
                height: '6px',
                backgroundColor: '#444',
                borderRadius: '3px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${Math.round((loadedCount / frameCount) * 100)}%`,
                  backgroundColor: '#3b82f6',
                  transition: 'width 0.1s ease',
                }}
              />
            </div>
            <span style={{ fontSize: '12px', color: '#aaa' }}>
              {loadedCount} / {frameCount} ({Math.round((loadedCount / frameCount) * 100)}%)
            </span>
          </div>
        )}
      </div>

      {/* Scrubber Controls */}
      <div
        style={{
          width: '100%',
          marginTop: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '8px 12px',
          backgroundColor: '#1f2937',
          borderRadius: '6px',
          boxSizing: 'border-box',
          color: '#f3f4f6',
        }}
      >
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            padding: '6px 12px',
            backgroundColor: isPlaying ? '#ef4444' : '#2563eb',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 500,
            fontSize: '13px',
          }}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        {/* Range Slider */}
        <input
          type="range"
          min={1}
          max={frameCount}
          value={currentFrame}
          onChange={(e) => {
            setIsPlaying(false);
            setFrame(Number(e.target.value));
          }}
          style={{
            flex: 1,
            cursor: 'pointer',
            accentColor: '#3b82f6',
          }}
        />

        {/* Frame Counter */}
        <div style={{ fontSize: '13px', minWidth: '90px', textAlign: 'right' }}>
          Frame: <strong>{currentFrame}</strong> / {frameCount}
        </div>
      </div>
    </div>
  );
};

export default VideoScrubber;

'use client';

import React from 'react';

export interface VideoOverlayProps {
  /** Main overlay title / heading text */
  text?: string;
  /** Alias for text */
  title?: string;
  /** Secondary supporting description / subtext */
  description?: string;
  /** Optional badge label */
  badgeText?: string;
  /** Optional custom badge icon */
  badgeIcon?: React.ReactNode;
  /** Optional additional CSS classes */
  className?: string;
  /** Optional extra content or children */
  children?: React.ReactNode;
}

export const VideoOverlay: React.FC<VideoOverlayProps> = ({
  text,
  title,
  description,
  badgeText = 'State-of-the-Art Comfort',
  badgeIcon,
  className = '',
  children,
}) => {
  const displayTitle = text || title || 'Professional Clinic Design - Built for Your Comfort';

  return (
    <div
      className={`absolute inset-x-0 bottom-0 h-[22%] sm:h-[18%] md:h-[15%] min-h-[110px] bg-gradient-to-t from-white/85 to-transparent z-10 flex flex-col justify-end px-4 sm:px-8 md:px-12 lg:px-16 pb-4 sm:pb-6 pointer-events-none ${className}`}
      aria-label="Video Section Info Overlay"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 drop-shadow-sm">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {displayTitle}
          </h2>
          {description && (
            <p className="text-xs sm:text-sm md:text-base font-medium text-slate-700 max-w-2xl">
              {description}
            </p>
          )}
        </div>

        {/* Optional Right Feature/Specialty Badge */}
        {badgeText && (
          <div className="hidden lg:flex items-center space-x-2 text-slate-800 text-xs font-semibold uppercase tracking-wider bg-white/60 backdrop-blur-sm px-3.5 py-1.5 rounded-md border border-slate-200/50 shadow-sm">
            {badgeIcon ? (
              badgeIcon
            ) : (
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
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
            <span>{badgeText}</span>
          </div>
        )}

        {children}
      </div>
    </div>
  );
};

export default VideoOverlay;

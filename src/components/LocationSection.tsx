'use client';

import React from 'react';

export interface BusinessHoursConfig {
  weekday?: string;
  saturday?: string;
  sunday?: string;
}

export interface LocationSectionProps {
  /** Clinic physical address */
  address?: string;
  /** Clinic telephone number */
  phone?: string;
  /** Clinic contact email address */
  email?: string;
  /** Business hours object or text */
  hours?: BusinessHoursConfig;
  /** Google Maps Embed URL */
  mapEmbedUrl?: string;
  /** External Google Maps directions URL */
  directionsUrl?: string;
  /** Additional container CSS classes */
  className?: string;
}

export const LocationSection: React.FC<LocationSectionProps> = ({
  address = 'Dashmesh Nagar, New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra 431001',
  phone = '+91 99600 60163',
  email = 'info@mangaldental.com',
  hours = {
    weekday: 'Monday – Sunday: 9:00 AM – 10:30 PM',
    saturday: 'Monday – Sunday: 9:00 AM – 10:30 PM',
    sunday: 'Monday – Sunday: 9:00 AM – 10:30 PM',
  },
  mapEmbedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15009.548790376168!2d75.31062438715819!3d19.865865700000008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdb990040ac09fb%3A0x973941c633eb4491!2sMangal%20Dental!5e0!3m2!1sen!2sin!4v1787156362498!5m2!1sen!2sin',
  directionsUrl = 'https://www.google.com/maps/search/?api=1&query=Mangal+Dental+Chhatrapati+Sambhajinagar',
  className = '',
}) => {
  return (
    <section
      id="location"
      className={`py-20 lg:py-28 bg-slate-950 text-white relative overflow-hidden font-sans ${className}`}
      aria-label="Clinic Location and Contact Information"
    >
      {/* Background Ambience Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#06b6d4]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#06b6d4]/10 border border-[#06b6d4]/30 px-3.5 py-1 rounded-full text-xs font-bold text-[#06b6d4] uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
            <span>Visit Our Practice</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Location & Contact Details
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Conveniently located in Dashmesh Nagar, New Usmanpura, Chhatrapati Sambhajinagar.
          </p>
        </div>

        {/* Responsive Grid: Stacked on Mobile, Side-by-Side on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* =========================================================================
              (2 & 3) Contact Information Card (Left Column)
             ========================================================================= */}
          <div className="lg:col-span-5 bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl space-y-6">
            <div className="space-y-6">
              {/* Brand & Clinic Name */}
              <div className="border-b border-slate-800 pb-5">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-[#06b6d4]/15 border border-[#06b6d4]/40 flex items-center justify-center text-[#06b6d4]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white tracking-tight uppercase">
                      Mangal Dental
                    </h3>
                    <span className="text-[11px] font-semibold text-[#06b6d4] uppercase tracking-wider block -mt-0.5">
                      मंगल डेंटल • Chhatrapati Sambhajinagar
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mt-2">
                  Located in the prestigious Alkapuri commercial hub with dedicated patient parking and private concierge assistance.
                </p>
              </div>

              {/* Physical Address */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#06b6d4]/15 border border-[#06b6d4]/30 flex items-center justify-center flex-shrink-0 text-[#06b6d4]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                    Clinic Address
                  </span>
                  <p className="text-sm font-semibold text-white mt-0.5 leading-snug">
                    {address}
                  </p>
                </div>
              </div>

              {/* Telephone (Clickable tel: Link) */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#06b6d4]/15 border border-[#06b6d4]/30 flex items-center justify-center flex-shrink-0 text-[#06b6d4]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                    Phone & Appointment Desk
                  </span>
                  <a
                    href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                    className="text-sm font-bold text-white hover:text-[#06b6d4] transition-colors mt-0.5 inline-block"
                  >
                    {phone}
                  </a>
                  <p className="text-[11px] text-slate-400">Direct Doctor & Emergency Consultation</p>
                </div>
              </div>

              {/* Email (Clickable mailto: Link) */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#06b6d4]/15 border border-[#06b6d4]/30 flex items-center justify-center flex-shrink-0 text-[#06b6d4]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                    Email Inquiry
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="text-sm font-semibold text-[#06b6d4] hover:underline mt-0.5 inline-block"
                  >
                    {email}
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 text-emerald-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Opening Hours
                  </span>
                  <div className="space-y-1 text-xs text-slate-300">
                    <p className="flex justify-between">
                      <span>Monday – Sunday:</span>
                      <strong className="text-white">9:00 AM – 10:30 PM</strong>
                    </p>
                    <p className="flex justify-between text-slate-400">
                      <span>Thursday (Extended):</span>
                      <strong className="text-white">9:00 AM – 11:30 PM</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* (5) Get Directions CTA Button */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-3.5 bg-[#06b6d4] hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-[#06b6d4]/20 transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
              >
                <span>Get Directions in Google Maps</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>

              {/* (6) Clinic Accreditation & Rating Badge */}
              <div className="flex items-center justify-between bg-slate-950/80 px-3.5 py-2 rounded-xl border border-slate-800 text-[11px] text-slate-400">
                <div className="flex items-center space-x-1.5 text-amber-400">
                  <span className="font-bold text-white">5.0</span>
                  <div className="flex text-amber-400">
                    {'★★★★★'.split('').map((star, i) => (
                      <span key={i}>{star}</span>
                    ))}
                  </div>
                  <span className="text-slate-400">(30+ Google Reviews)</span>
                </div>
                <span className="text-slate-300 font-semibold">Trusted Local Clinic</span>
              </div>
            </div>
          </div>

          {/* =========================================================================
              (1) Embedded Google Map (Vadodara, Gujarat) in 16:9 max-height 500px Container
             ========================================================================= */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between">
            <div className="relative w-full aspect-video max-h-[500px] h-full min-h-[340px]">
              <iframe
                title="Mangal Dental - Chhatrapati Sambhajinagar Location"
                src={mapEmbedUrl}
                className="absolute inset-0 w-full h-full border-0 filter grayscale-[15%] contrast-[105%]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Map Footer Bar */}
            <div className="p-4 bg-slate-900/95 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-300 gap-2">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-medium text-slate-200">
                  Free Valet Parking Available on Premise
                </span>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#06b6d4] hover:text-cyan-300 font-bold flex items-center space-x-1"
              >
                <span>Explore Nearby Transit & Landmarks</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;

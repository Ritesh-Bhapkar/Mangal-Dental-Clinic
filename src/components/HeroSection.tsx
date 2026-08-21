'use client';

import React from 'react';
import Link from 'next/link';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-slate-950 text-white overflow-hidden pt-32 pb-16">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#06b6d4]/15 to-sky-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Award Pill */}
        <div className="inline-flex items-center space-x-2.5 bg-slate-900/90 border border-[#06b6d4]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#06b6d4] uppercase tracking-widest mb-6 shadow-xl shadow-[#06b6d4]/5">
          <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
          <span>Mangal Dental (मंगल डेंटल) • Chhatrapati Sambhajinagar</span>
        </div>

        {/* Master Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white max-w-5xl mx-auto leading-[1.1]">
          We Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] via-cyan-300 to-sky-400">Smiles</span> That Redefine Confidence.
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
          Experience world-class cosmetic dentistry, 3D Digital Smile Design (DSD), and pain-free implantology inside our state-of-the-art clinical sanctuary.
        </p>

        {/* CTA Buttons */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#booking"
            className="w-full sm:w-auto px-8 py-4 bg-[#06b6d4] hover:bg-cyan-400 text-slate-950 font-black text-sm uppercase tracking-wider rounded-2xl shadow-xl shadow-[#06b6d4]/25 transition-all transform hover:-translate-y-1 flex items-center justify-center space-x-2"
          >
            <span>Book Your Smile Consultation</span>
            <svg width="16" height="16" className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <Link
            href="tel:09960060163"
            className="w-full sm:w-auto px-8 py-4 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-[#06b6d4]/50 text-white font-bold text-sm uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center space-x-2"
          >
            <svg width="16" height="16" className="w-4 h-4 text-[#06b6d4] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l.8 2.4a1 1 0 01-.27.997L8.5 8.5c1.024 1.843 2.657 3.476 4.5 4.5l1.42-1.16a1 1 0 01.997-.27l2.4.8A1 1 0 0121 16.72V20a2 2 0 01-2 2h-1C12.82 22 2 11.18 2 6V5z" />
            </svg>
            <span>Call +91 99600 60163</span>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto border-t border-slate-800/80 pt-8">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 sm:p-5 backdrop-blur-sm">
            <div className="text-3xl sm:text-4xl font-black text-amber-400">5.0 ★</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
              30+ Google Reviews
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
            <div className="text-3xl sm:text-4xl font-black text-cyan-300">Cosmetic</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
              Dentistry & Makeovers
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
            <div className="text-3xl sm:text-4xl font-black text-emerald-400">Accessible</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
              Wheelchair Friendly • Free Parking
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
            <div className="text-3xl sm:text-4xl font-black text-[#06b6d4]">Flexible</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
              Google Pay / NFC Payments
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

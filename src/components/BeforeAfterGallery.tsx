'use client';

import React from 'react';
import Link from 'next/link';

interface CaseStudy {
  id: string;
  title: string;
  treatment: string;
  duration: string;
  description: string;
  results: string[];
}

export const BeforeAfterGallery: React.FC = () => {
  const cases: CaseStudy[] = [
    {
      id: 'case-1',
      title: 'Full Porcelain Smile Rehabilitation',
      treatment: 'Handcrafted Minimal-Prep Veneers',
      duration: '2 Appointments • 10 Days',
      description:
        'Corrected severe discoloration and enamel wear with 10 custom porcelain veneers designed to harmonise with facial symmetry.',
      results: ['+8 Shades Natural Brightness', 'Flawless Golden Proportions', 'Zero Sensitivity Protocol'],
    },
    {
      id: 'case-2',
      title: 'All-on-4 Guided Dental Implants',
      treatment: 'Same-Day Full Arch Reconstruction',
      duration: '1 Day Surgical Protocol',
      description:
        'Replaced missing dentition with 3D CBCT guided titanium implants and immediate zirconia fixed prosthesis.',
      results: ['Immediate 100% Chewing Force', 'Natural Gumline Architecture', 'Permanent Fixed Solution'],
    },
    {
      id: 'case-3',
      title: 'Invisalign® & Laser Contour Harmony',
      treatment: 'Clear Aligners + Laser Gingivectomy',
      duration: '6 Months Total Care',
      description:
        'Corrected crossbite alignment and gummy smile with non-invasive clear aligners and gentle diode laser gum contouring.',
      results: ['Symmetrical Tooth Exposure', 'Ideal Midline Realignment', 'No Metal Brackets'],
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#06b6d4] uppercase tracking-widest bg-[#06b6d4]/10 border border-[#06b6d4]/30 px-3.5 py-1 rounded-full">
            Clinical Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mt-3">
            Real Patient Transformations
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Explore actual smile makeovers engineered through precision biomedical technology and artisan craftsmanship.
          </p>
        </div>

        {/* 3 Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((cs) => (
            <div
              key={cs.id}
              className="bg-slate-950/80 border border-slate-800 rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#06b6d4]/40 transition-all duration-300 shadow-xl group"
            >
              <div>
                {/* Visual Treatment Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold text-[#06b6d4] uppercase tracking-wider bg-[#06b6d4]/10 px-3 py-1 rounded-full border border-[#06b6d4]/20">
                    {cs.treatment}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{cs.duration}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {cs.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  {cs.description}
                </p>
              </div>

              <div>
                <div className="border-t border-slate-800 pt-4 mb-6 space-y-2">
                  {cs.results.map((res, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-slate-300">
                      <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{res}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="#booking"
                  className="w-full inline-flex items-center justify-center py-3 bg-slate-900 hover:bg-[#06b6d4] text-slate-300 hover:text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-700 hover:border-[#06b6d4] transition-all"
                >
                  Consult on Similar Case
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterGallery;

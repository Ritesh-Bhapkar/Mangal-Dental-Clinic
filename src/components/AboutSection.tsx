'use client';

import React from 'react';
import Link from 'next/link';

interface DoctorProfile {
  name: string;
  role: string;
  credentials: string[];
  bio: string;
  avatarColor: string;
  initials: string;
}

export const AboutSection: React.FC = () => {
  const doctors: DoctorProfile[] = [
    {
      name: 'Dr. Deepak Thakur',
      role: 'Lead Dentist',
      credentials: [],
      bio: 'Lead dentist at Mangal Dental with extensive experience in restorative and cosmetic dentistry. Known for clear explanations, gentle care, and painless treatment techniques.',
      avatarColor: 'from-[#06b6d4] to-blue-700',
      initials: 'DT',
    },
  ];

  const featureBadges = ['Painless Procedures', 'Clear Explanations', 'High Hygiene Standards'];

  return (
    <section id="about" className="py-24 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-[#06b6d4] uppercase tracking-widest bg-[#06b6d4]/10 px-3.5 py-1 rounded-full border border-[#06b6d4]/30">
              Our Philosophy & Heritage
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Compassionate, Modern Dentistry — Focused On You.
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Mangal Dental (मंगल डेंटल) provides modern, evidence-based dental care with an emphasis on comfort, hygiene, and clear patient communication.
            </p>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Our team focuses on painless treatment techniques, high sterilization standards, and personalized treatment plans for lasting oral health.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="#booking"
                className="px-6 py-3 bg-[#06b6d4] hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-full shadow-lg shadow-[#06b6d4]/20 transition-all"
              >
                Meet Our Clinical Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-6 flex flex-col justify-center text-center">
              <span className="text-3xl lg:text-4xl font-black text-amber-400">5.0 ★</span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-2">
                30+ Google Reviews
              </span>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-6 flex flex-col justify-center text-center">
              <span className="text-sm text-slate-300">Amenities</span>
              <div className="text-xs text-slate-200 mt-2">Wheelchair accessibility • Free parking • Google Pay & NFC</div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Meet Our Lead Dentist
            </h3>
            <p className="text-slate-400 text-sm mt-2">
              Our multidisciplinary specialists collaborate seamlessly to deliver flawless medical outcomes.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            {doctors.map((doc, idx) => (
              <div
                key={idx}
                className="bg-slate-950/70 border border-slate-800 rounded-[28px] p-5 sm:p-7 hover:border-[#06b6d4]/40 transition-all duration-300 group"
              >
                <div className="grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-6 md:gap-8 items-center">
                  <div className="relative">
                    <img
                      src="/dr-deepak.png"
                      alt={doc.name}
                      className="w-full aspect-[4/5] rounded-[22px] object-cover object-top border border-slate-700 shadow-xl shadow-slate-950/40"
                    />
                  </div>

                  <div className="space-y-4 text-left">
                    <div>
                      <h4 className="text-2xl sm:text-3xl font-black text-white group-hover:text-cyan-300 transition-colors">
                        {doc.name}
                      </h4>
                      <p className="mt-1 text-sm sm:text-base font-semibold text-[#06b6d4]">{doc.role}</p>
                    </div>

                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                      {doc.bio}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {featureBadges.map((badge) => (
                        <span
                          key={badge}
                          className="inline-flex items-center rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/10 px-3 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-cyan-200"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

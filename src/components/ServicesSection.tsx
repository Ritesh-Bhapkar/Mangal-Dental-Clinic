'use client';

import React from 'react';
import Link from 'next/link';

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  popular?: boolean;
}

export const ServicesSection: React.FC = () => {
  const services: ServiceItem[] = [
    {
      id: 'cosmetic',
      title: 'Cosmetic Dentistry',
      category: 'Cosmetic Dentistry',
      popular: true,
      description:
        'Porcelain veneers, composite bonding and smile makeovers tailored to your facial features for natural-looking results.',
      features: ['Digital Smile Design (DSD)', 'Porcelain Veneers', 'Teeth Bonding'],
      icon: (
        <svg width="24" height="24" className="w-6 h-6 text-[#06b6d4] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 'emergency',
      title: 'Emergency Dental Care',
      category: 'Emergency Care',
      popular: true,
      description:
        'Rapid assessment and same-day relief for acute dental pain, trauma, and infections with priority slots available.',
      features: ['Same-Day Appointments', 'Pain Management', 'Urgent Restorative Care'],
      icon: (
        <svg width="24" height="24" className="w-6 h-6 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      id: 'pediatric',
      title: 'Pediatric Care',
      category: 'Children & Family',
      description:
        'Gentle, child-focused dentistry with behavior-friendly approaches, preventive care and early orthodontic guidance.',
      features: ['Child-Friendly Exams', 'Preventive Fluoride', 'Habit Counseling'],
      icon: (
        <svg width="24" height="24" className="w-6 h-6 text-teal-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      id: 'sedation',
      title: 'Sedation Dentistry',
      category: 'Comfort & Anxiety-Free',
      description:
        'Options for nitrous oxide and conscious sedation to ensure comfortable, pain-free procedures for anxious patients.',
      features: ['Nitrous Oxide', 'Oral Sedation Options', 'Monitored Recovery'],
      icon: (
        <svg width="24" height="24" className="w-6 h-6 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      id: 'preventative',
      title: 'Precision Hygiene & Diagnostics',
      category: 'Preventative Care',
      description:
        'Ultrasonic plaque elimination, AI-assisted cavity diagnostics, and gentle remineralization protocols for long-term health.',
      features: ['Air-Flow Prophylaxis', 'Low-Dose Digital X-Rays', 'Oral Microbiome Assessment'],
      icon: (
        <svg width="24" height="24" className="w-6 h-6 text-emerald-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
    {
      id: 'restorative',
      title: 'Same-Day Restorative Care',
      category: 'Emergency & Endodontics',
      description:
        'CEREC same-day ceramic crowns, painless root canal microsurgery, and rapid relief for acute dental emergencies.',
      features: ['1-Hour Ceramic Crowns', 'Microscopic Endodontics', 'Priority Same-Day Slots'],
      icon: (
        <svg width="24" height="24" className="w-6 h-6 text-rose-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#06b6d4] uppercase tracking-widest bg-[#06b6d4]/10 px-3.5 py-1 rounded-full border border-[#06b6d4]/30">
            Comprehensive Clinical Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mt-3">
            Tailored Treatments & Smile Architecture
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Blending advanced Swiss biomedical technology with artisan aesthetic dentistry for unparalleled outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative group bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-[#06b6d4]/50 rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-[#06b6d4]/10 transform hover:-translate-y-1"
            >
              {service.popular && (
                <span className="absolute top-5 right-5 text-[10px] font-bold text-sky-300 bg-sky-950/90 border border-sky-700/60 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Patient Favorite
                </span>
              )}

              <div>
                <div className="w-12 h-12 rounded-2xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-[#06b6d4]/50 transition-all">
                  {service.icon}
                </div>
                <span className="text-xs font-bold text-[#06b6d4] uppercase tracking-wider block mb-1">
                  {service.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div>
                <ul className="space-y-2 border-t border-slate-800/80 pt-4 mb-6 text-xs text-slate-300">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="#booking"
                  className="inline-flex items-center text-xs font-bold text-[#06b6d4] group-hover:text-white group-hover:translate-x-1 transition-all"
                >
                  <span>Inquire About Treatment</span>
                  <svg width="16" height="16" className="w-4 h-4 ml-1.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

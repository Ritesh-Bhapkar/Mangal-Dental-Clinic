"use client";

import React from 'react';

export const GoogleReviews: React.FC = () => {
  const reviews = [
    {
      author: 'Anita Sharma',
      text: 'Dr. Deepak Thakur explained my treatment clearly and made the procedure painless. Clinic was spotless and staff were very caring.',
    },
    {
      author: 'Rakesh Patel',
      text: 'Quick appointment, professional care and excellent follow-up. Highly recommend Mangal Dental for emergency and cosmetic work.',
    },
    {
      author: 'Priya Kulkarni',
      text: "My child felt comfortable during the visit — gentle paediatric care and friendly staff. Dr. Thakur was patient and kind.",
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center mb-6 bg-[#06b6d4]/10 border border-[#06b6d4]/30 px-3 py-1 rounded-full text-xs font-bold text-[#06b6d4] uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
          <span>Google Reviews</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black">5.0 ★ — 30+ Google Reviews</h2>
        <p className="text-slate-400 mt-2">Real patients praise Dr. Deepak Thakur for painless treatment and clear explanations.</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-slate-950/70 border border-slate-800 rounded-2xl p-6 text-left">
              <p className="text-slate-200 text-sm mb-4">"{r.text}"</p>
              <div className="text-xs font-bold text-[#06b6d4]">— {r.author}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;

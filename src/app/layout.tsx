import React from 'react';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mangal Dental (मंगल डेंटल) | Family Dental Care, Chhatrapati Sambhajinagar',
  description:
    'Mangal Dental — compassionate, modern dentistry led by Dr. Deepak Thakur. Cosmetic, emergency and pediatric dental care in Chhatrapati Sambhajinagar.',
  keywords: [
    'Mangal Dental',
    'Dr. Deepak Thakur',
    'Cosmetic Dentistry',
    'Emergency Dental Care',
    'Pediatric Dentistry',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}

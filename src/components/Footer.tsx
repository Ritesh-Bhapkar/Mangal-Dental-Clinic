"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-16 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 flex items-center justify-center">
                <Image src="/logo.png" alt="Mangal Dental logo" width={36} height={36} quality={100} className="object-contain" style={{ objectFit: 'contain' }} />
              </div>
              <span className="text-base font-black text-white uppercase tracking-tight">
                Mangal Dental
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Setting the international standard for aesthetic dental engineering, facial smile design, and anxiety-free patient care.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-semibold">
                ADA Member
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-semibold">
                AACD Accredited
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-semibold">
                HIPAA Secure
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
              Explore Practice
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="#home" className="hover:text-[#06b6d4] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#videos" className="hover:text-[#06b6d4] transition-colors">
                  Clinic Tour & Studio
                </Link>
              </li>
              <li>
                <Link href="#gallery" className="hover:text-[#06b6d4] transition-colors">
                  Smile Transformations
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#06b6d4] transition-colors">
                  Services & Treatments
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-[#06b6d4] transition-colors">
                  Clinical Doctors
                </Link>
              </li>
              <li>
                <Link href="#location" className="hover:text-[#06b6d4] transition-colors">
                  Map & Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
              Aesthetic Treatments
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="#services" className="hover:text-cyan-400 transition-colors">
                  Digital Smile Design (DSD)
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-cyan-400 transition-colors">
                  Handcrafted Porcelain Veneers
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-cyan-400 transition-colors">
                  3D Guided Implants
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-cyan-400 transition-colors">
                  Invisalign® SmartTrack
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-cyan-400 transition-colors">
                  Laser Teeth Brightening
                </Link>
              </li>
            </ul>
          </div>

          {/* Emergency Concierge */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
              Patient Concierge
            </h4>
            <div className="space-y-3">
              <p className="text-xs text-slate-400">
                Clinic Phone:
                <br />
                <strong className="text-white text-sm">+91 99600 60163</strong>
              </p>
              <p className="text-xs text-slate-400">
                General Inquiries:
                <br />
                <strong className="text-slate-200">info@mangaldental.com</strong>
              </p>
              <div className="pt-2">
                <Link
                  href="#booking"
                  className="inline-block px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg border border-slate-700 text-[11px] font-semibold transition-colors"
                >
                  Book Online Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Mangal Dental. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">HIPAA Compliance</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

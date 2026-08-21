'use client';

import React from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import CinematicVideoSection from '../components/CinematicVideoSection';
import ServicesSection from '../components/ServicesSection';
import BeforeAfterGallery from '../components/BeforeAfterGallery';
import AboutSection from '../components/AboutSection';
import GoogleReviews from '../components/GoogleReviews';
import BookingForm from '../components/BookingForm';
import LocationSection from '../components/LocationSection';
import Footer from '../components/Footer';

export default function WeDesignSmilesPage() {
  return (
    <div id="home" className="min-h-screen bg-slate-950 text-white font-sans selection:bg-[#06b6d4] selection:text-slate-950">
      {/* 1. Fixed Sticky Navigation Bar */}
      <Navigation
        sections={['home', 'journey', 'services', 'transformations', 'about', 'clinic', 'booking', 'location']}
      />

      <main className="relative flex flex-col">
        {/* =========================================================================
          HERO SECTION
          "We Design Smiles That Redefine Confidence"
           ========================================================================= */}
        <HeroSection />

        {/* =========================================================================
            SECTION 1 — VIDEO 1: 111.mp4
            Reception / Clinic Tour -> Doctor's Chair
            Position: Immediately BELOW Hero section
           ========================================================================= */}
        <CinematicVideoSection
          id="journey"
          videoSrc="/videos/111.mp4"
          posterSrc="/videos/video_1_frames/frame_0001.webp"
          sectionNumber="01 — YOUR JOURNEY"
          badgeText="Reception & Consultation Experience"
          title="Mangal Dental - Professional Dental Care"
          subtitle="Your journey to perfect smiles starts here."
          description="Take an intimate first look inside our tranquil reception lounge, private arrival suites, and ergonomic treatment suites designed to eliminate clinical anxiety."
          featureTag="State-of-the-Art Walkthrough"
        />

        {/* =========================================================================
            CLINIC / SERVICES CONTENT
            Digital Smile Design, Implants, Invisalign, Whitening, Hygiene, Emergency
           ========================================================================= */}
        <ServicesSection />

        {/* =========================================================================
            SECTION 2 — VIDEO 2: 222.mp4
            Treatment -> Before & After Results Gallery
            Position: Further down the website, after relevant services/treatments
           ========================================================================= */}
        <CinematicVideoSection
          id="transformations"
          videoSrc="/videos/222.mp4"
          posterSrc="/videos/video_2_frames/frame_0001.webp"
          sectionNumber="02 — TRANSFORMING SMILES"
          badgeText="Treatment to Results Wall Transition"
          title="See Our Smile Transformations - Before & After Results"
          subtitle="Join hundreds of satisfied patients who achieved their dream smiles."
          description="Watch the seamless progression from treatment chair to our renowned Smile Transformation Wall, celebrating radiant porcelain makeovers and renewed patient confidence."
          featureTag="99.4% Patient Satisfaction"
        />

        {/* =========================================================================
            RESULTS / CASE STUDIES & ABOUT US CONTENT
            Case Studies, Clinic Story, Board-Certified Clinicians & Accreditations
           ========================================================================= */}
        <BeforeAfterGallery />
        <AboutSection />

        {/* GOOGLE REVIEWS */}
        <GoogleReviews />

        {/* =========================================================================
            SECTION 3 — VIDEO 3: 333.mp4
            Clinic Continuity / Patient Area & Active Flow
            Position: Further down the website, after Video 2 and related content
           ========================================================================= */}
        <CinematicVideoSection
          id="clinic"
          videoSrc="/videos/333.mp4"
          posterSrc="/videos/video_3_frames/frame_0001.webp"
          sectionNumber="03 — OUR CLINIC"
          badgeText="Sanctuary Architecture & Patient Flow"
          title="Professional Clinic Design - Built for Your Comfort"
          subtitle="Every space designed for your peace of mind."
          description="Experience our soothing acoustic design, zero-stress sedation suites, and advanced surgical robotics engineered for absolute comfort and pristine sterilization standards."
          featureTag="Tranquil Environment"
        />

        {/* =========================================================================
            CONTACT / APPOINTMENT BOOKING FORM
           ========================================================================= */}
        <section id="booking" className="py-20 lg:py-28 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BookingForm />
          </div>
        </section>

        {/* =========================================================================
            LOCATION & MAP SECTION (Vadodara, Gujarat)
           ========================================================================= */}
        <LocationSection />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

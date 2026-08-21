'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export interface NavItemConfig {
  label: string;
  id: string;
}

export interface NavigationProps {
  sections?: string[];
  navItems?: NavItemConfig[];
  className?: string;
}

export const Navigation: React.FC<NavigationProps> = ({
  sections = ['home', 'journey', 'services', 'transformations', 'about', 'clinic', 'booking', 'location'],
  navItems,
  className = '',
}) => {
  const defaultItems: NavItemConfig[] = [
    { label: 'Home', id: 'home' },
    { label: 'Your Journey', id: 'journey' },
    { label: 'Services', id: 'services' },
    { label: 'Transformations', id: 'transformations' },
    { label: 'About Us', id: 'about' },
    { label: 'Our Clinic', id: 'clinic' },
    { label: 'Location', id: 'location' },
    { label: 'Book Appointment', id: 'booking' },
  ];

  const items = navItems || defaultItems;

  const [activeSection, setActiveSection] = useState<string>(items[0]?.id || 'home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
      const scrollPosition = window.scrollY + 120;
      const trackSections = sections.length > 0 ? sections : items.map((item) => item.id);

      for (let i = trackSections.length - 1; i >= 0; i--) {
        const sectionId = trackSections[i];
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }

      if (window.scrollY < 100) {
        setActiveSection(trackSections[0] || 'home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections, items]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
      return;
    }

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(targetId);
    }
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md shadow-xl shadow-black/40 border-b border-slate-800/80 py-3.5'
          : 'bg-slate-950/70 backdrop-blur-sm border-b border-slate-800/40 py-5'
      } ${className}`}
      aria-label="Main Clinic Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="#home"
            onClick={(e) => scrollToSection(e, 'home')}
            className="flex items-center space-x-3 group focus:outline-none"
          >
            <div className="w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-all">
              <Image
                src="/logo.png"
                alt="Mangal Dental logo"
                width={40}
                height={40}
                quality={100}
                priority
                className="object-contain"
                style={{ objectFit: 'contain' }}
              />
            </div>

            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-[#06b6d4] uppercase group-hover:text-cyan-300 transition-colors">
                Mangal Dental
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase -mt-1">
                मंगल डेंटल • Chhatrapati Sambhajinagar
              </span>
            </div>
          </Link>

          {/* Desktop Horizontal Navigation Menu */}
          <div className="hidden xl:flex items-center space-x-1 bg-slate-900/70 border border-slate-800/80 px-4 py-1.5 rounded-full shadow-inner">
            {items
              .filter((item) => item.id !== 'booking')
              .map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                      isActive
                        ? 'text-[#06b6d4] font-semibold bg-[#06b6d4]/10'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#06b6d4] animate-pulse" />
                    )}
                  </Link>
                );
              })}
          </div>

          {/* CTA Button */}
          <div className="flex items-center space-x-3">
            <Link
              href="#booking"
              onClick={(e) => scrollToSection(e, 'booking')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs xl:text-sm font-bold text-slate-950 bg-[#06b6d4] hover:bg-cyan-400 rounded-full shadow-lg shadow-[#06b6d4]/20 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Book Appointment
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-[#06b6d4] transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <svg
                width="24"
                height="24"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-4 pt-3 pb-5 border-t border-slate-800/80 space-y-1.5 bg-slate-950/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl">
            {items
              .filter((item) => item.id !== 'booking')
              .map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#06b6d4] font-bold bg-[#06b6d4]/10 border-l-2 border-[#06b6d4]'
                        : 'text-slate-300 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]" />
                    )}
                  </Link>
                );
              })}

            <div className="pt-3">
              <Link
                href="#booking"
                onClick={(e) => scrollToSection(e, 'booking')}
                className="flex items-center justify-center w-full py-3 text-sm font-bold text-slate-950 bg-[#06b6d4] hover:bg-cyan-400 rounded-xl shadow-md transition-all"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Sparkles, Menu as MenuIcon, X, MapPin, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { MayaLogo } from './MayaLogo';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenAiConcierge: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenAiConcierge,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Banner for Operating Hours & Quick Contact */}
      <div className="bg-[#081E1A] border-b border-[#D4AF37]/30 text-[#F3E9D2]/80 text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Hours: {RESTAURANT_INFO.hours}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{RESTAURANT_INFO.landmark}</span>
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'top-0 bg-[#0D2B26]/95 backdrop-blur-md border-b border-[#D4AF37]/35 shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-2.5'
            : 'top-0 md:top-[33px] bg-gradient-to-b from-[#0D2B26]/98 via-[#0D2B26]/80 to-transparent py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Brand Golden Monogram Logo */}
          <a href="#home" className="flex items-center group transition-transform hover:scale-[1.02] shrink">
            <MayaLogo size="md" showText={true} />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8 lg:space-x-10">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-200 relative py-1 ${
                    isActive
                      ? 'text-[#D4AF37]'
                      : 'text-[#F3E9D2]/75 hover:text-[#D4AF37]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] rounded-full shadow-[0_0_8px_#D4AF37]" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Action CTAs - Clear Spacing & Distinct AI Button */}
          <div className="hidden sm:flex items-center gap-4 lg:gap-5 ml-6">
            <button
              onClick={onOpenAiConcierge}
              className="px-3.5 py-2 border border-[#D4AF37]/60 bg-[#163832] text-[#F3E9D2] hover:border-[#D4AF37] hover:bg-[#D4AF37]/20 transition-all cursor-pointer relative group flex items-center gap-2 text-[11px] font-medium tracking-wide shadow-[0_0_12px_rgba(212,175,55,0.15)]"
              title="Maya AI Menu Assistant"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] group-hover:scale-110 transition-transform animate-pulse" />
              <span>AI Menu</span>
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
            </button>

            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="px-4 py-2 border border-[#F3E9D2]/20 bg-[#163832] text-[#F3E9D2] hover:text-[#D4AF37] hover:border-[#D4AF37] text-[11px] uppercase tracking-[0.15em] font-medium flex items-center gap-2 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Call Now</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="px-5 py-2 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] font-bold text-[11px] uppercase tracking-[0.2em] shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Table</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="px-3.5 py-1.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] text-[#0D2B26] font-bold text-[10px] uppercase tracking-wider shadow-md"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-[#F3E9D2]/20 text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-[#0D2B26]/98 backdrop-blur-xl border-b border-[#D4AF37]/40 px-6 pt-6 pb-8 mt-3 space-y-5 shadow-2xl animate-fadeIn">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-[0.25em] font-light text-[#F3E9D2] hover:text-[#D4AF37] py-2 border-b border-[#F3E9D2]/10"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAiConcierge();
                }}
                className="w-full py-3 border border-[#D4AF37]/50 bg-[#163832] text-[#F3E9D2] font-medium text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Ask Maya AI Concierge</span>
              </button>

              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="w-full py-3 bg-[#163832] border border-[#F3E9D2]/20 text-[#F3E9D2] font-medium text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] text-[#0D2B26] font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve a Table</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};


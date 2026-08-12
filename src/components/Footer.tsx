import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Clock, ArrowUpRight } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { MayaLogo } from './MayaLogo';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenAiConcierge: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenAiConcierge }) => {
  return (
    <footer id="contact" className="bg-[#0D2B26] border-t border-[#D4AF37]/25 text-[#F3E9D2] font-sans">
      
      {/* Top Banner Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-[#D4AF37]/20">
        
        {/* Brand Intro Column */}
        <div className="md:col-span-5 space-y-6">
          <MayaLogo size="lg" showText={true} />

          <p className="text-xs text-[#F3E9D2]/70 leading-relaxed font-light max-w-sm">
            {RESTAURANT_INFO.subTagline}. A sanctuary of multi-sensory fine dining, master mixology, and atmospheric elegance in Lalpur.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="px-6 py-3 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] font-bold text-[11px] uppercase tracking-[0.25em] hover:brightness-110 transition-all cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.25)] text-center"
            >
              Reserve Table
            </button>
            <button
              onClick={onOpenAiConcierge}
              className="px-6 py-3 border border-[#F3E9D2]/20 bg-[#163832] text-[#F3E9D2] font-light text-[11px] uppercase tracking-[0.25em] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all cursor-pointer text-center"
            >
              AI Menu Assistant
            </button>
          </div>
        </div>

        {/* Location & Hours */}
        <div className="md:col-span-4 space-y-4 text-xs font-light">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-mono block mb-2">
            Sanctuary Location
          </span>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <span className="text-[#F3E9D2]/80 leading-relaxed">
              {RESTAURANT_INFO.address}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="text-[#F3E9D2]/80">
              Operating Hours: {RESTAURANT_INFO.hours}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-[#F3E9D2]/80 hover:text-[#D4AF37] transition-colors">
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Quick Links & Social */}
        <div className="md:col-span-3 space-y-4 text-xs font-light">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-mono block mb-2">
            Connect & Social
          </span>

          <ul className="space-y-2 text-[#F3E9D2]/70">
            <li>
              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D4AF37] flex items-center gap-2 transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D4AF37]" />
                <span>Instagram @maya_multicuisine</span>
                <ArrowUpRight className="w-3 h-3 text-[#D4AF37]" />
              </a>
            </li>
            <li>
              <a
                href={RESTAURANT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D4AF37] flex items-center gap-2 transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#D4AF37]" />
                <span>Facebook Page</span>
                <ArrowUpRight className="w-3 h-3 text-[#D4AF37]" />
              </a>
            </li>
            <li>
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D4AF37] flex items-center gap-2 transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span>Google Maps Location</span>
                <ArrowUpRight className="w-3 h-3 text-[#D4AF37]" />
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Editorial Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#F3E9D2]/50 gap-4 font-mono">
        <div>
          © {new Date().getFullYear()} MAYA MULTICUISINE • LALPUR, RANCHI
        </div>
        <div className="flex gap-8">
          <span>Est. MCMXXIV</span>
          <span>Pan Asian • North Indian • Continental</span>
        </div>
        <div className="text-[#D4AF37]">
          Fine Dining Experience
        </div>
      </div>

    </footer>
  );
};

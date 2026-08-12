import React from 'react';
import { Clock, MapPin, Award, HeartHandshake, Wine, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="about" className="py-24 bg-[#0D2B26] border-t border-[#D4AF37]/25 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4AF37] text-xs font-mono uppercase tracking-[0.3em] mb-2 block">
            Crafted For The Connoisseur
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light italic text-[#F3E9D2] mb-4">
            A Symphony of <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFF5D6] via-[#F3E9D2] to-[#D4AF37]">Serenity & Style</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] mx-auto mb-6 shadow-[0_0_8px_#D4AF37]" />
          <p className="text-[#F3E9D2]/80 font-light text-sm sm:text-base leading-relaxed">
            Welcome to Maya Multicuisine in Lalpur — an oasis of culinary excellence where illuminated warm LED wall arches, plush sage armchairs, and extraordinary global flavors unite.
          </p>
        </div>

        {/* 2-Column Grid: Imagery & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Column 1: Video Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 border border-[#D4AF37]/50 shadow-[0_0_30px_rgba(212,175,55,0.15)] overflow-hidden bg-[#163832] group">
              <video
                autoPlay
                loop
                muted
                playsInline
                poster="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
                className="w-full h-[280px] sm:h-[420px] object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700"
              >
                <source src={RESTAURANT_INFO.videoBgUrl} type="video/mp4" />
                Your browser does not support HTML5 video.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2B26] via-transparent to-transparent opacity-85" />
              
              <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-[#163832]/90 backdrop-blur-md border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-mono tracking-widest uppercase flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
                <span>Signature Fine Dining</span>
              </div>

              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white z-20">
                <p className="font-serif text-lg sm:text-xl italic text-[#D4AF37]">The Grand Arched Dining Hall</p>
                <p className="text-[11px] sm:text-xs text-[#F3E9D2]/80 font-mono mt-1">Illuminated warm LED archway alcoves & sage green armchair booths</p>
              </div>
            </div>
          </div>

          {/* Column 2: Narrative & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#163832] border border-[#D4AF37]/25 p-5 sm:p-8 shadow-2xl">
              <h3 className="font-serif text-xl sm:text-2xl text-[#D4AF37] mb-3 font-light">
                Where Culinary Tradition Meets Modern Sophistication
              </h3>
              <p className="text-[#F3E9D2]/80 text-xs sm:text-sm leading-relaxed mb-4 font-light">
                At Maya Multicuisine, every detail is meticulously curated. From our signature <strong className="text-[#D4AF37] font-normal">Palak Patta Chat assembled live at your table</strong> to our smoke-infused botanical mocktails, we deliver an immersive multi-sensory dining experience.
              </p>
              <p className="text-[#F3E9D2]/80 text-xs sm:text-sm leading-relaxed font-light">
                Whether you are hosting an intimate family dinner, a corporate celebration, or a casual weekend gathering, our expansive menu caters to every palate with uncompromising freshness and flair.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-[#163832] border border-[#D4AF37]/20 p-4 flex items-start gap-3 hover:border-[#D4AF37]/50 transition-all">
                <Award className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F3E9D2]">Multicuisine Variety</p>
                  <p className="text-[10px] font-mono text-[#F3E9D2]/60 mt-0.5">100+ Veg & Non-Veg creations</p>
                </div>
              </div>

              <div className="bg-[#163832] border border-[#D4AF37]/20 p-4 flex items-start gap-3 hover:border-[#D4AF37]/50 transition-all">
                <Wine className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F3E9D2]">Artisan Bar Lounge</p>
                  <p className="text-[10px] font-mono text-[#F3E9D2]/60 mt-0.5">Smoke bubbles & custom brews</p>
                </div>
              </div>

              <div className="bg-[#163832] border border-[#D4AF37]/20 p-4 flex items-start gap-3 hover:border-[#D4AF37]/50 transition-all">
                <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F3E9D2]">Open Every Day</p>
                  <p className="text-[10px] font-mono text-[#F3E9D2]/60 mt-0.5">12:00 PM – 11:30 PM</p>
                </div>
              </div>

              <div className="bg-[#163832] border border-[#D4AF37]/20 p-4 flex items-start gap-3 hover:border-[#D4AF37]/50 transition-all">
                <HeartHandshake className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F3E9D2]">Warm Hospitality</p>
                  <p className="text-[10px] font-mono text-[#F3E9D2]/60 mt-0.5">Attentive & courteous service</p>
                </div>
              </div>
            </div>

            {/* Address & Reservation Action Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] font-bold text-xs uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:brightness-110 transition-all cursor-pointer"
              >
                Reserve Your Table
              </button>
              
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 border border-[#F3E9D2]/20 bg-[#163832] text-[#F3E9D2] hover:text-[#D4AF37] hover:border-[#D4AF37] text-xs font-medium uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all"
              >
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span>Get Directions</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

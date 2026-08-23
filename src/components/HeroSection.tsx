import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Calendar, ChevronDown, Sparkles, Utensils, Star, ShieldCheck, Eye } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { MayaLogo } from './MayaLogo';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onOpenAiConcierge: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onOpenAiConcierge,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 sm:pt-36 pb-16 overflow-hidden bg-[#0D2B26] font-sans">
      
      {/* ---------------- BACKGROUND INTERIOR VIDEO LAYER ---------------- */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster={RESTAURANT_INFO.videoBgFallback}
          className="w-full h-full object-cover scale-105 filter brightness-[0.38] contrast-110"
        >
          <source src={RESTAURANT_INFO.videoBgUrl} type="video/mp4" />
          Your browser does not support HTML5 background video.
        </video>

        {/* Video Overlay Gradients matching warm illuminated arch tone */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2B26] via-[#0D2B26]/65 to-[#0D2B26]/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_100%,#0D2B26_0%)]" />
      </div>

      {/* ---------------- HERO CENTRAL CONTENT CONTAINER ---------------- */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center flex flex-col items-center">
        
        {/* Golden Emblem Centerpiece */}
        <div className="mb-6 transform hover:scale-105 transition-transform duration-500">
          <MayaLogo size="xl" showText={false} />
        </div>

        {/* Luxury Monogram Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#163832]/90 border border-[#D4AF37]/50 text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-mono mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(212,175,55,0.15)]">
          <Star className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
          <span>Premier Fine Dining Sanctuary • Lalpur</span>
          <Star className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
        </div>

        {/* Main Title */}
        <h1 className="font-serif text-4xl sm:text-7xl md:text-8xl font-light italic text-[#F3E9D2] mb-4 tracking-tight leading-none drop-shadow-2xl">
          MAYA <span className="not-italic font-normal text-2xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-[#FFF5D6] via-[#F3E9D2] to-[#D4AF37] block mt-2 font-serif tracking-[0.15em] sm:tracking-[0.2em]">MULTICUISINE</span>
        </h1>

        {/* Headline & Subtitle */}
        <div className="max-w-2xl mx-auto mb-8 space-y-2 px-2">
          <p className="font-serif italic text-base sm:text-xl text-[#D4AF37] font-light">
            "Grand Arched Dining Hall"
          </p>
          <p className="text-xs sm:text-sm text-[#F3E9D2]/80 font-light leading-relaxed tracking-wide">
            "{RESTAURANT_INFO.tagline}" — Savor authentic North Indian, Pan Asian, Sizzlers & Continental master creations in an opulent arched setting. Opposite Peace Road, near S.G Exotica Apartment in Lalpur.
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-12">
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] font-bold text-xs uppercase tracking-[0.25em] shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Utensils className="w-4 h-4" />
            <span>Explore Menu</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 border border-[#D4AF37] bg-[#163832]/90 backdrop-blur-md text-[#F3E9D2] font-bold text-xs uppercase tracking-[0.25em] shadow-2xl hover:border-[#D4AF37] hover:text-[#D4AF37] active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#D4AF37]" />
            <span>Reserve Table</span>
          </button>

          <button
            onClick={onOpenAiConcierge}
            className="w-full sm:w-auto px-6 py-4 border border-[#F3E9D2]/20 bg-[#163832]/80 backdrop-blur-md text-[#F3E9D2]/90 font-medium text-[11px] uppercase tracking-[0.2em] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
            <span>AI Menu Assistant</span>
          </button>
        </div>

        {/* Trust & Key Features Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl w-full pt-8 border-t border-[#F3E9D2]/10 text-[#F3E9D2]/75 text-[11px] font-mono tracking-widest uppercase">
          <div className="flex items-center justify-center gap-2 bg-[#163832]/80 border border-[#D4AF37]/20 p-3">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>100+ Dishes</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-[#163832]/80 border border-[#D4AF37]/20 p-3">
            <Star className="w-4 h-4 text-[#D4AF37]" />
            <span>4.8★ Google</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-[#163832]/80 border border-[#D4AF37]/20 p-3">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Live Kitchen</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-[#163832]/80 border border-[#D4AF37]/20 p-3">
            <Utensils className="w-4 h-4 text-[#D4AF37]" />
            <span>12PM – 11:30PM</span>
          </div>
        </div>

        {/* Down Arrow */}
        <a
          href="#about"
          className="mt-8 text-[#F3E9D2]/40 hover:text-[#D4AF37] transition-colors animate-bounce p-2"
          aria-label="Scroll to About section"
        >
          <ChevronDown className="w-6 h-6" />
        </a>
      </div>

      {/* ---------------- FULL INTERIOR VIDEO TOUR MODAL ---------------- */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0D2B26]/95 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-[#163832] border border-[#D4AF37] p-2 shadow-[0_0_40px_rgba(212,175,55,0.25)]">
            <div className="flex items-center justify-between p-4 border-b border-[#F3E9D2]/10">
              <span className="font-serif text-[#F3E9D2] text-lg italic">
                Maya Multicuisine — Interior Experience
              </span>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="text-[#F3E9D2]/60 hover:text-[#D4AF37] text-xl font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="relative aspect-video bg-[#0D2B26]">
              <video
                controls
                autoPlay
                muted
                className="w-full h-full object-cover"
                poster={RESTAURANT_INFO.videoBgFallback}
              >
                <source src={RESTAURANT_INFO.videoBgUrl} type="video/mp4" />
              </video>
            </div>
            <div className="p-4 text-xs text-[#F3E9D2]/70 flex flex-col sm:flex-row justify-between items-center gap-3 font-light">
              <span>Experience our warm arched LED hall, glass roof canopy, and sage armchair lounge in Lalpur.</span>
              <button
                onClick={() => {
                  setIsVideoModalOpen(false);
                  onOpenBooking();
                }}
                className="px-5 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] text-[#0D2B26] font-bold uppercase tracking-[0.2em] text-[10px]"
              >
                Reserve Table
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

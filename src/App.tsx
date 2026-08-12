import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { InteractiveMenuSection } from './components/InteractiveMenuSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AiConciergeModal } from './components/AiConciergeModal';
import { MenuItem } from './types';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAiConciergeOpen, setIsAiConciergeOpen] = useState(false);
  const [preSelectedItems, setPreSelectedItems] = useState<{ item: MenuItem; count: number }[]>([]);

  const handleOpenBookingWithItems = (items: { item: MenuItem; count: number }[]) => {
    setPreSelectedItems(items);
    setIsBookingOpen(true);
  };

  const handleOpenBookingGeneral = () => {
    setPreSelectedItems([]);
    setIsBookingOpen(true);
  };

  return (
    <div className="bg-[#0D2B26] text-[#F3E9D2] font-sans min-h-screen selection:bg-[#D4AF37] selection:text-[#0D2B26]">
      
      {/* Sticky Top Navigation */}
      <Navbar
        onOpenBooking={handleOpenBookingGeneral}
        onOpenAiConcierge={() => setIsAiConciergeOpen(true)}
      />

      {/* Hero Section with Video Background */}
      <HeroSection
        onOpenBooking={handleOpenBookingGeneral}
        onOpenAiConcierge={() => setIsAiConciergeOpen(true)}
      />

      {/* Culinary Story & Ambience Highlights */}
      <AboutSection
        onOpenBooking={handleOpenBookingGeneral}
      />

      {/* Interactive Menu Section with Slider and Ordering Basket */}
      <InteractiveMenuSection
        onReserveTableWithItems={handleOpenBookingWithItems}
      />

      {/* Atmosphere Gallery with Lightbox */}
      <GallerySection />

      {/* Guest Reviews & Submission */}
      <ReviewsSection />

      {/* Footer */}
      <Footer
        onOpenBooking={handleOpenBookingGeneral}
        onOpenAiConcierge={() => setIsAiConciergeOpen(true)}
      />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preSelectedItems={preSelectedItems}
      />

      {/* AI Concierge Modal */}
      <AiConciergeModal
        isOpen={isAiConciergeOpen}
        onClose={() => setIsAiConciergeOpen(false)}
        onReserveTable={() => {
          setIsAiConciergeOpen(false);
          setIsBookingOpen(true);
        }}
      />

    </div>
  );
}

import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
  UtensilsCrossed,
  Sandwich,
  Soup,
  Pizza,
  Salad,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle2,
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, CHEF_PICKS } from '../data/menuData';
import { MenuItem } from '../types';

interface InteractiveMenuProps {
  onReserveTableWithItems: (selectedItems: { item: MenuItem; count: number }[]) => void;
}

type BasketMap = Record<string, { item: MenuItem; count: number }>;

export const InteractiveMenuSection: React.FC<InteractiveMenuProps> = ({
  onReserveTableWithItems,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('starters');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [selectedBasket, setSelectedBasket] = useState<BasketMap>({});
  const [sliderIndex, setSliderIndex] = useState(0);

  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = direction === 'left' ? -240 : 240;
      categoryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Category Icon Mapping
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-4 h-4" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4" />;
      case 'UtensilsCrossed': return <UtensilsCrossed className="w-4 h-4" />;
      case 'Sandwich': return <Sandwich className="w-4 h-4" />;
      case 'Soup': return <Soup className="w-4 h-4" />;
      case 'Pizza': return <Pizza className="w-4 h-4" />;
      case 'Salad': return <Salad className="w-4 h-4" />;
      default: return <UtensilsCrossed className="w-4 h-4" />;
    }
  };

  // Helper to ensure EVERY dish card displays a high-resolution culinary image
  const getDishImage = (item: MenuItem): string => {
    if (item.image) return item.image;

    const nameLower = item.name.toLowerCase();
    const descLower = item.description.toLowerCase();

    if (nameLower.includes('paneer') || descLower.includes('paneer')) {
      return 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('chicken') || descLower.includes('chicken')) {
      return 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('mutton') || nameLower.includes('lamb') || descLower.includes('mutton')) {
      return 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('fish') || nameLower.includes('prawn') || nameLower.includes('seafood')) {
      return 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('corn') || nameLower.includes('crispy')) {
      return 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('kebab') || nameLower.includes('tikka') || nameLower.includes('tandoor') || nameLower.includes('seekh')) {
      return 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('soup') || descLower.includes('soup')) {
      return 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('salad') || descLower.includes('salad')) {
      return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('pizza') || descLower.includes('pizza')) {
      return 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('pasta') || descLower.includes('pasta') || nameLower.includes('spaghetti')) {
      return 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('noodle') || nameLower.includes('chow') || nameLower.includes('hakka') || nameLower.includes('asian') || nameLower.includes('sushi')) {
      return 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('rice') || nameLower.includes('biryani') || nameLower.includes('pulao')) {
      return 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('burger') || nameLower.includes('bao') || nameLower.includes('wrap') || nameLower.includes('sandwich')) {
      return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('dal') || nameLower.includes('curry') || nameLower.includes('gravy') || nameLower.includes('masala')) {
      return 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('naan') || nameLower.includes('roti') || nameLower.includes('paratha') || nameLower.includes('bread') || nameLower.includes('kulcha')) {
      return 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('dessert') || nameLower.includes('cake') || nameLower.includes('ice cream') || nameLower.includes('brownie') || nameLower.includes('jamun') || nameLower.includes('halwa')) {
      return 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80';
    }
    if (nameLower.includes('drink') || nameLower.includes('mocktail') || nameLower.includes('shake') || nameLower.includes('mojito') || nameLower.includes('cooler') || nameLower.includes('beverage')) {
      return 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80';
    }

    if (item.diet === 'veg') {
      return 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80';
    }
    return 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80';
  };

  // Slider navigation
  const nextSlide = () => {
    setSliderIndex((prev) => (prev + 1) % CHEF_PICKS.length);
  };

  const prevSlide = () => {
    setSliderIndex((prev) => (prev - 1 + CHEF_PICKS.length) % CHEF_PICKS.length);
  };

  // Filtered menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      const matchesCategory = item.category === activeCategory;

      // Diet match
      const matchesDiet =
        dietFilter === 'all' || item.diet === dietFilter;

      // Search query match
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.subCategory && item.subCategory.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesDiet && matchesSearch;
    });
  }, [activeCategory, dietFilter, searchQuery]);

  // Group by subcategory
  const groupedItems = useMemo<Record<string, MenuItem[]>>(() => {
    const groups: Record<string, MenuItem[]> = {};
    filteredItems.forEach((item) => {
      const sub = item.subCategory || 'Signature Selections';
      if (!groups[sub]) groups[sub] = [];
      groups[sub].push(item);
    });
    return groups;
  }, [filteredItems]);

  // Basket Management
  const addToBasket = (item: MenuItem) => {
    setSelectedBasket((prev) => {
      const current = prev[item.id]?.count || 0;
      return {
        ...prev,
        [item.id]: { item, count: current + 1 },
      };
    });
  };

  const removeFromBasket = (itemId: string) => {
    setSelectedBasket((prev) => {
      const current = prev[itemId]?.count || 0;
      if (current <= 1) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return {
        ...prev,
        [itemId]: { ...prev[itemId], count: current - 1 },
      };
    });
  };

  const basketList: { item: MenuItem; count: number }[] = Object.values(selectedBasket);
  const totalBasketAmount = basketList.reduce(
    (sum, entry) => sum + entry.item.price * entry.count,
    0
  );
  const totalItemCount = basketList.reduce((sum, entry) => sum + entry.count, 0);

  const currentPick = CHEF_PICKS[sliderIndex];

  return (
    <section id="menu" className="py-24 bg-[#0D2B26] relative text-[#F3E9D2] font-sans border-t border-[#D4AF37]/25 overflow-hidden">
      {/* ---------------- PREMIUM LUXURY BACKGROUND LAYER (MAYA ILLUMINATED ARCHES & STEAM) ---------------- */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Golden Radial Ambient Light Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14),transparent_70%)] blur-3xl" />
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(242,208,107,0.1),transparent_70%)] blur-3xl animate-slow-glow" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12),transparent_70%)] blur-3xl" />

        {/* Maya Signature Illuminated Wall Archway Silhouette Background Motifs */}
        <div className="absolute top-10 -left-16 w-80 h-[520px] opacity-20 pointer-events-none animate-arch-glow">
          <svg viewBox="0 0 200 350" className="w-full h-full text-[#D4AF37] fill-none stroke-current stroke-[1.5]">
            <path d="M 20 350 V 100 A 80 80 0 0 1 180 100 V 350" />
            <path d="M 30 350 V 105 A 70 70 0 0 1 170 105 V 350" strokeDasharray="4 4" />
            <path d="M 40 350 V 110 A 60 60 0 0 1 160 110 V 350" opacity="0.6" />
          </svg>
        </div>

        <div className="absolute bottom-10 -right-16 w-96 h-[600px] opacity-20 pointer-events-none animate-arch-glow" style={{ animationDelay: '3s' }}>
          <svg viewBox="0 0 200 350" className="w-full h-full text-[#D4AF37] fill-none stroke-current stroke-[1.5]">
            <path d="M 20 350 V 100 A 80 80 0 0 1 180 100 V 350" />
            <path d="M 30 350 V 105 A 70 70 0 0 1 170 105 V 350" strokeDasharray="4 4" />
            <path d="M 40 350 V 110 A 60 60 0 0 1 160 110 V 350" opacity="0.6" />
          </svg>
        </div>

        {/* Floating Culinary Steam & Gold Spice Motes */}
        <div className="absolute top-1/3 left-1/4 w-3 h-3 rounded-full bg-[#D4AF37]/40 blur-xs animate-float-particle-1" />
        <div className="absolute top-1/2 right-1/3 w-4 h-4 rounded-full bg-[#D4AF37]/30 blur-xs animate-float-particle-2" />
        <div className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 rounded-full bg-[#D4AF37]/50 blur-xs animate-float-particle-3" />

        {/* Elegant Gold Grid Line Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.04]" 
          style={{
            backgroundImage: `linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)`,
            backgroundSize: '4rem 4rem'
          }}
        />

        {/* Subtle Arch Motifs & Golden Crest Watermarks */}
        <div className="absolute top-20 -left-20 w-96 h-96 border border-[#D4AF37]/10 rounded-full pointer-events-none" />
        <div className="absolute top-32 -left-12 w-80 h-80 border border-[#D4AF37]/15 rounded-full pointer-events-none" />
        <div className="absolute bottom-40 -right-20 w-[450px] h-[450px] border border-[#D4AF37]/10 rounded-full pointer-events-none" />
        <div className="absolute bottom-52 -right-12 w-[380px] h-[380px] border border-[#D4AF37]/15 rounded-full pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-8 border-b border-[#D4AF37]/20">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-mono block mb-2">
              02 / ARTISANAL SELECTION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light italic text-[#F3E9D2]">
              The Culinary <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFF5D6] via-[#F3E9D2] to-[#C5A059]">Repertoire</span>
            </h2>
          </div>
          <p className="text-xs text-[#F3E9D2]/70 font-light max-w-sm mt-3 md:mt-0 leading-relaxed">
            From clay ovens of North India to pan-Asian wok creations and European bistro favorites, curated for discerning palates.
          </p>
        </div>

        {/* ---------------- CHEF'S SIGNATURE SLIDER ---------------- */}
        <div className="mb-16 sm:mb-20">
          <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
            <span className="text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#D4AF37] font-mono">
              CURATED CHEF'S HIGHLIGHTS
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-9 h-9 sm:w-10 sm:h-10 border border-[#F3E9D2]/20 bg-[#163832] flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-9 h-9 sm:w-10 sm:h-10 border border-[#F3E9D2]/20 bg-[#163832] flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          {/* Featured Slider Card */}
          <div className="relative bg-[#163832] border border-[#D4AF37]/35 p-4 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center shadow-[0_0_30px_rgba(212,175,55,0.12)]">
            <div className="md:col-span-5 relative h-52 sm:h-80 overflow-hidden border border-[#D4AF37]/20">
              <img
                src={currentPick.image || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'}
                alt={currentPick.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#0D2B26]/90 text-[8.5px] uppercase tracking-[0.2em] text-[#D4AF37] font-mono border border-[#D4AF37]/40 shadow-lg">
                {currentPick.tags ? currentPick.tags[0] : "CHEF'S PICK"}
              </div>
            </div>

            <div className="md:col-span-7 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#F3E9D2]/60 font-mono flex-wrap">
                <span>SELECTION {sliderIndex + 1} OF {CHEF_PICKS.length}</span>
                <span>•</span>
                <span className="text-[#D4AF37]">
                  {currentPick.diet === 'veg' ? 'VEGETARIAN' : 'NON-VEGETARIAN'}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-light italic text-[#F3E9D2]">
                {currentPick.name}
              </h3>

              <p className="text-xs text-[#F3E9D2]/75 leading-relaxed font-light">
                {currentPick.description}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border-t border-[#F3E9D2]/10">
                <span className="font-serif text-2xl text-[#D4AF37] font-normal">
                  ₹{currentPick.price}
                </span>

                <button
                  onClick={() => addToBasket(currentPick)}
                  className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] font-bold text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.2em] hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add To Pre-Order Selection</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- CATEGORY & FILTER TOOLBAR ---------------- */}
        <div className="space-y-6 mb-12">
          
          {/* Categories Tab Bar with Left & Right Scroll Controls */}
          <div className="relative flex items-center group">
            {/* Left Scroll Arrow */}
            <button
              onClick={() => scrollCategories('left')}
              className="flex absolute -left-2 sm:-left-4 z-20 w-8 h-8 sm:w-9 sm:h-9 items-center justify-center bg-[#163832] border border-[#D4AF37] text-[#D4AF37] rounded-full shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:scale-110 hover:bg-[#D4AF37] hover:text-[#0D2B26] transition-all cursor-pointer"
              aria-label="Scroll Categories Left"
              title="Scroll Left"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Scrollable Container */}
            <div
              ref={categoryScrollRef}
              className="flex items-center gap-2 sm:gap-3 overflow-x-auto py-3 px-6 sm:px-8 scroll-smooth border-b border-[#F3E9D2]/10 w-full touch-pan-x"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {MENU_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 sm:px-5 py-2.5 sm:py-3 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] font-light whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 sm:gap-2.5 border shrink-0 ${
                      isActive
                        ? 'border-[#D4AF37] bg-[#D4AF37]/25 text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.25)] font-medium'
                        : 'border-[#F3E9D2]/15 bg-[#163832] text-[#F3E9D2]/70 hover:border-[#D4AF37]/50 hover:text-[#F3E9D2]'
                    }`}
                  >
                    {getCategoryIcon(cat.iconName)}
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Scroll Arrow */}
            <button
              onClick={() => scrollCategories('right')}
              className="flex absolute -right-2 sm:-right-4 z-20 w-8 h-8 sm:w-9 sm:h-9 items-center justify-center bg-[#163832] border border-[#D4AF37] text-[#D4AF37] rounded-full shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:scale-110 hover:bg-[#D4AF37] hover:text-[#0D2B26] transition-all cursor-pointer"
              aria-label="Scroll Categories Right"
              title="Scroll Right"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Search & Dietary Toggle Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F3E9D2]/40" />
              <input
                type="text"
                placeholder="Search dish, ingredient, spice..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#163832] border border-[#D4AF37]/25 pl-10 pr-4 py-2.5 text-xs text-[#F3E9D2] placeholder-[#F3E9D2]/30 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            {/* Diet Filter Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              {(['all', 'veg', 'non-veg'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setDietFilter(filter)}
                  className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] border transition-all cursor-pointer flex-1 sm:flex-none ${
                    dietFilter === filter
                      ? 'border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] text-[#0D2B26] font-bold shadow-md'
                      : 'border-[#F3E9D2]/15 bg-[#163832] text-[#F3E9D2]/60 hover:text-[#F3E9D2]'
                  }`}
                >
                  {filter === 'all' && 'All Menu'}
                  {filter === 'veg' && 'Veg Only'}
                  {filter === 'non-veg' && 'Non-Veg'}
                </button>
              ))}
            </div>

          </div>

        </div>

        {/* ---------------- DISHES GRID ---------------- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${dietFilter}-${searchQuery}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="space-y-12"
          >
            {Object.keys(groupedItems).length === 0 ? (
              <div className="text-center py-20 bg-[#163832] border border-[#D4AF37]/20 p-8">
                <p className="font-serif text-2xl text-[#F3E9D2]/50 italic mb-2">No culinary matches found</p>
                <p className="text-xs text-[#F3E9D2]/40 font-light">Try adjusting your search query or dietary preferences.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setDietFilter('all');
                  }}
                  className="mt-4 px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] text-[#0D2B26] text-[10px] uppercase tracking-[0.2em] font-semibold"
                >
                  Reset Search Filters
                </button>
              </div>
            ) : (
              (Object.entries(groupedItems) as [string, MenuItem[]][]).map(([subCatName, items]) => (
                <div key={subCatName} className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-[#D4AF37]/20 pb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shadow-[0_0_6px_#D4AF37]" />
                    <h3 className="font-serif text-xl font-light text-[#F3E9D2] italic">
                      {subCatName}
                    </h3>
                    <span className="text-[10px] text-[#D4AF37]/70 font-mono tracking-widest">
                      ({items.length} OPTIONS)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map((item, itemIdx) => {
                      const inBasketCount = selectedBasket[item.id]?.count || 0;
                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: itemIdx * 0.03 }}
                          className="bg-[#163832]/90 backdrop-blur-md border border-[#D4AF37]/30 p-5 hover:border-[#D4AF37] hover:shadow-[0_8px_30px_rgba(212,175,55,0.22)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                        >
                          {/* Top subtle golden shimmer line on card hover */}
                          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <div>
                            {/* Dish Image Banner for ALL Dishes */}
                            <div className="mb-3.5 w-full h-36 sm:h-44 overflow-hidden border border-[#D4AF37]/35 relative rounded-sm group-hover:border-[#D4AF37] transition-all">
                              <img
                                src={getDishImage(item)}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                loading="lazy"
                                className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#163832]/90 via-transparent to-transparent" />
                            </div>

                            <div className="flex items-start justify-between gap-2 sm:gap-3 mb-2">
                              <div className="flex items-center gap-2 flex-wrap flex-1">
                                {/* Veg / Non-Veg Dot */}
                                <div
                                  className={`w-3.5 h-3.5 border p-0.5 flex items-center justify-center shrink-0 ${
                                    item.diet === 'veg'
                                      ? 'border-emerald-500'
                                      : 'border-rose-500'
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      item.diet === 'veg'
                                        ? 'bg-emerald-500'
                                        : 'bg-rose-500'
                                    }`}
                                  />
                                </div>

                                <h4 className="font-medium text-sm text-[#F3E9D2] group-hover:text-[#D4AF37] transition-colors">
                                  {item.name}
                                </h4>
                              </div>

                              <span className="font-serif text-base text-[#D4AF37] font-normal shrink-0">
                                ₹{item.price}
                              </span>
                            </div>

                            <p className="text-xs text-[#F3E9D2]/70 leading-relaxed font-light mb-4 pl-6">
                              {item.description}
                            </p>

                            {item.priceNote && (
                              <p className="text-[10px] text-[#D4AF37] italic pl-6 mb-3">
                                Note: {item.priceNote}
                              </p>
                            )}
                          </div>

                        <div className="flex items-center justify-between pt-3 border-t border-[#F3E9D2]/10">
                          <span className="text-[9px] uppercase tracking-[0.2em] text-[#F3E9D2]/40 font-mono">
                            {item.diet === 'veg' ? 'VEGETARIAN' : 'NON-VEGETARIAN'}
                          </span>

                          {inBasketCount > 0 ? (
                            <div className="flex items-center gap-2 bg-[#0D2B26] border border-[#D4AF37]/60 px-2 py-1">
                              <button
                                onClick={() => removeFromBasket(item.id)}
                                className="w-5 h-5 bg-[#163832] text-[#F3E9D2] flex items-center justify-center hover:text-[#D4AF37]"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-mono font-bold text-[#D4AF37] px-2">
                                {inBasketCount}
                              </span>
                              <button
                                onClick={() => addToBasket(item)}
                                className="w-5 h-5 bg-[#D4AF37] text-[#0D2B26] flex items-center justify-center hover:bg-white"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addToBasket(item)}
                              className="px-3 py-1.5 border border-[#D4AF37]/30 bg-[#0D2B26] text-[#F3E9D2] text-[10px] uppercase tracking-[0.15em] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all cursor-pointer flex items-center gap-1"
                            >
                              <Plus className="w-3 h-3 text-[#D4AF37]" />
                              <span>Select Dish</span>
                            </button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </motion.div>
        </AnimatePresence>

        {/* Taxes & Charges Footer Note */}
        <div className="mt-12 p-4 bg-[#163832] border border-[#D4AF37]/20 text-[11px] text-[#F3E9D2]/60 text-center font-light">
          * Maya Multicuisine levies standard taxes as per Government regulations. Please inform our captain regarding any specific spice levels or food sensitivities.
        </div>

        {/* ---------------- PRE-ORDER BASKET FLOATING BAR ---------------- */}
        {totalItemCount > 0 && (
          <div className="fixed bottom-4 left-3 right-3 sm:bottom-6 sm:left-4 sm:right-4 max-w-xl mx-auto z-40 bg-[#163832]/98 backdrop-blur-xl border border-[#D4AF37] p-3 sm:p-4 shadow-[0_0_35px_rgba(212,175,55,0.3)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 font-sans">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] text-[#0D2B26] shrink-0">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#F3E9D2]">
                  {totalItemCount} {totalItemCount === 1 ? 'Dish' : 'Dishes'} Selected
                </p>
                <p className="text-[#D4AF37] font-serif font-light text-sm">
                  Subtotal: ₹{totalBasketAmount}
                </p>
              </div>
            </div>

            <button
              onClick={() => onReserveTableWithItems(basketList)}
              className="w-full sm:w-auto px-4 py-2.5 sm:px-5 sm:py-3 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] font-bold text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.25em] hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Book Table With Pre-Order</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

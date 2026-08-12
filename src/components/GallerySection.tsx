import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';
import { Eye, X } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-24 bg-[#0D2B26] border-t border-[#D4AF37]/25 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#D4AF37] text-xs font-mono uppercase tracking-[0.3em] mb-2 block">
            Visual Ambiance & Culinary Art
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light italic text-[#F3E9D2] mb-3">
            Inside <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFF5D6] via-[#F3E9D2] to-[#D4AF37]">Maya Multicuisine</span>
          </h2>
          <p className="text-[#F3E9D2]/80 font-light text-xs sm:text-sm leading-relaxed">
            Take a glance into our warm arched LED dining hall, fluted bar counter, glass roof canopy, and hand-crafted gourmet presentations in Lalpur, Ranchi.
          </p>
          <div className="w-20 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] mx-auto mt-4 shadow-[0_0_8px_#D4AF37]" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative bg-[#163832] border border-[#D4AF37]/25 overflow-hidden cursor-pointer shadow-2xl hover:border-[#D4AF37] transition-all duration-300"
            >
              <div className="aspect-4/3 overflow-hidden relative">
                {item.videoUrl ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={item.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-95"
                  >
                    <source src={item.videoUrl} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-95"
                  />
                )}
                {item.videoUrl && (
                  <div className="absolute top-2.5 right-2.5 z-10 px-2 py-0.5 bg-[#0D2B26]/80 backdrop-blur-md border border-[#D4AF37]/50 text-[#D4AF37] text-[9px] font-mono tracking-widest uppercase">
                    Video
                  </div>
                )}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2B26]/95 via-[#0D2B26]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-[9px] text-[#D4AF37] uppercase tracking-[0.25em] font-mono mb-1">
                  {item.category}
                </span>
                <h4 className="font-serif text-lg font-light text-[#F3E9D2] mb-1">
                  {item.title}
                </h4>
                {item.caption && (
                  <p className="text-xs text-[#F3E9D2]/75 font-light line-clamp-2">
                    {item.caption}
                  </p>
                )}
                <div className="mt-3 flex items-center gap-1.5 text-xs text-[#D4AF37] font-medium uppercase tracking-wider">
                  <Eye className="w-4 h-4 text-[#D4AF37]" />
                  <span>Click to expand view</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-[#0D2B26]/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-[#163832] border border-[#D4AF37] shadow-[0_0_40px_rgba(212,175,55,0.25)]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-[#0D2B26] text-[#F3E9D2] hover:text-[#D4AF37] transition-colors cursor-pointer border border-[#D4AF37]/30"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="max-h-[75vh] overflow-hidden flex items-center justify-center bg-[#0D2B26]">
              {selectedImage.videoUrl ? (
                <video
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={selectedImage.image}
                  className="max-h-[75vh] w-full object-contain"
                >
                  <source src={selectedImage.videoUrl} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              )}
            </div>

            <div className="p-6 bg-[#163832] border-t border-[#D4AF37]/20">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-xl italic text-[#D4AF37]">
                  {selectedImage.title}
                </h3>
                <span className="px-3 py-1 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] uppercase font-mono tracking-widest">
                  {selectedImage.category}
                </span>
              </div>
              {selectedImage.caption && (
                <p className="text-[#F3E9D2]/80 text-xs sm:text-sm font-light leading-relaxed">
                  {selectedImage.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

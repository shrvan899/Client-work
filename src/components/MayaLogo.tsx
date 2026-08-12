import React from 'react';

interface MayaLogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const MayaLogo: React.FC<MayaLogoProps> = ({
  className = '',
  showText = true,
  size = 'md',
}) => {
  const heights = {
    sm: 'h-8',
    md: 'h-10 sm:h-12',
    lg: 'h-14 sm:h-16',
    xl: 'h-20 sm:h-24',
  }[size];

  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${className}`}>
      {/* Golden Monogram Emblem SVG matching the user's uploaded brand logo */}
      <div className={`relative ${heights} aspect-square flex items-center justify-center shrink-0`}>
        <svg
          viewBox="0 0 220 180"
          className="w-full h-full drop-shadow-[0_2px_10px_rgba(212,175,55,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="exactMayaGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F9ECBF" />
              <stop offset="25%" stopColor="#E9C968" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="75%" stopColor="#B38A22" />
              <stop offset="100%" stopColor="#E8C760" />
            </linearGradient>

            <linearGradient id="exactMayaGoldShine" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="30%" stopColor="#F5D061" />
              <stop offset="70%" stopColor="#C29A2B" />
              <stop offset="100%" stopColor="#8C6912" />
            </linearGradient>
          </defs>

          {/* Exact MA Interlocking Monogram Emblem */}
          <g fill="url(#exactMayaGold)">
            {/* Left M Leg - Sweeping stroke from top left serif curving down to bottom left */}
            <path d="M 38 28 L 62 28 C 52 50 36 82 22 108 C 16 118 10 124 2 126 C 10 120 20 108 28 92 L 48 48 C 50 42 46 34 38 28 Z" />

            {/* Left M Diagonal - Top left to bottom center V */}
            <path d="M 52 28 L 72 28 L 102 110 C 104 116 100 122 92 122 C 86 122 82 118 80 112 L 52 28 Z" />

            {/* Center M-to-A Interlocking Diagonal (Swooping from bottom V up to center peak) */}
            <path d="M 82 116 L 122 28 L 138 28 L 98 122 L 82 116 Z" fill="url(#exactMayaGoldShine)" />

            {/* A Left Leg - Sweeping from top right down-left to bottom interlocking flourish */}
            <path d="M 148 28 C 136 48 114 84 94 112 C 86 122 76 126 66 128 C 76 124 88 116 98 102 L 132 46 L 140 28 L 148 28 Z" fill="url(#exactMayaGoldShine)" />

            {/* A Right Leg - Sweeping from top right serif down to bottom right flare */}
            <path d="M 142 28 L 168 28 L 208 110 C 214 120 220 125 220 126 C 210 124 200 116 194 104 L 160 38 C 156 30 150 28 142 28 Z" />

            {/* A Horizontal Crossbar */}
            <path d="M 124 78 L 192 78 C 196 78 198 84 192 85 L 120 85 C 116 85 118 78 124 78 Z" />

            {/* Top Serif Accents for M and A */}
            <path d="M 32 28 L 74 28 C 76 28 76 32 72 32 L 36 32 C 32 32 30 28 32 28 Z" />
            <path d="M 138 28 L 174 28 C 178 28 178 32 174 32 L 134 32 C 132 32 134 28 138 28 Z" />
          </g>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col justify-center select-none">
          <span className="font-serif tracking-[0.22em] sm:tracking-[0.38em] font-light text-xl sm:text-3xl uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FFF2D6] via-[#F5D268] to-[#D4AF37] drop-shadow-sm leading-none">
            MAYA
          </span>
          <span className="text-[7.5px] sm:text-[9.5px] tracking-[0.3em] sm:tracking-[0.45em] text-[#D4AF37]/90 uppercase font-mono mt-0.5 sm:mt-1 font-medium">
            MULTICUISINE
          </span>
        </div>
      )}
    </div>
  );
};



import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface PerangkoStampProps {
  recipientName?: string;
}

export const PerangkoStamp: React.FC<PerangkoStampProps> = () => {
  return (
    <div className="relative group cursor-pointer select-none">
      {/* Decorative perangko postage stamp - Clean Minimalism theme */}
      <div className="w-22 h-26 sm:w-26 sm:h-30 bg-[#FFF1F1] p-1.5 shadow-sm border-2 border-dashed border-[#F4A261] rounded-sm relative flex flex-col justify-between overflow-hidden transform group-hover:rotate-3 group-hover:scale-105 transition-all duration-300">
        
        {/* Inner stamp frame */}
        <div className="w-full h-full border border-[#F4A261] bg-[#FFFBF7] p-1.5 flex flex-col justify-between items-center rounded-xs text-center relative z-10">
          
          {/* Header text on stamp */}
          <div className="w-full text-[8px] sm:text-[9px] font-bold text-[#F4A261] uppercase tracking-widest text-center border-b border-[#F5E8E0] pb-0.5">
            LOVE POSTAGE
          </div>

          {/* Center Illustration */}
          <div className="my-1 flex flex-col items-center justify-center relative">
            <div className="text-2xl sm:text-3xl leading-none">🌹</div>
          </div>

          {/* Price tag */}
          <div className="w-full text-[9px] sm:text-[10px] font-bold text-[#F4A261] text-center font-mono tracking-wider">
            $0.50
          </div>
        </div>

        {/* Vintage Circular Dotted Ink Cancellation Postmark Overlay ("Cap Pos") */}
        <div className="absolute -bottom-3 -left-4 w-16 h-16 pointer-events-none z-20 opacity-60 rotate-[-12deg]">
          <svg viewBox="0 0 100 100" className="w-full h-full text-[#E9C46A]">
            {/* Outer dotted circle */}
            <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
            {/* Stamp text */}
            <text x="50" y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">
              CAY'S HEART
            </text>
            <text x="50" y="58" textAnchor="middle" fontSize="8" fontWeight="600" fill="currentColor">
              01 AUG, 2026
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};


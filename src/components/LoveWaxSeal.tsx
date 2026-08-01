import React from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface LoveWaxSealProps {
  isClosed: boolean;
  onClick: () => void;
  waxColor?: string;
}

export const LoveWaxSeal: React.FC<LoveWaxSealProps> = ({
  onClick,
}) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="relative cursor-pointer z-30 select-none group flex flex-col items-center"
    >
      {/* Outer rich wax seal ring */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#C1121F] rounded-full shadow-[0_4px_12px_rgba(193,18,31,0.35)] border-4 border-[#A4161A] flex items-center justify-center relative overflow-hidden transition-all duration-300 transform group-hover:scale-105">
        
        {/* Glossy inner highlight */}
        <div className="absolute top-1 left-3 w-6 h-2.5 bg-white/30 rounded-full blur-[1px] transform -rotate-45" />

        {/* Embossed inner seal circle */}
        <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-[#F5E8E0]/40 flex flex-col items-center justify-center shadow-inner bg-[#A4161A]/40">
          <Heart className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-white drop-shadow-sm" />
        </div>
      </div>
    </motion.div>
  );
};


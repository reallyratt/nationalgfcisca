import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LetterContent, Language } from '../types';
import { Heart } from 'lucide-react';

interface LetterPopupProps {
  isOpen: boolean;
  onClose: () => void;
  letterContent: LetterContent;
  setLetterContent: React.Dispatch<React.SetStateAction<LetterContent>>;
  language: Language;
}

export const LetterPopup: React.FC<LetterPopupProps> = ({
  isOpen,
  onClose,
  letterContent,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#523D35]/40 backdrop-blur-xs cursor-pointer"
      >
        {/* Animated Pop-Up Letter Card - Clean Minimalism */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 30 }}
          transition={{ type: 'spring', damping: 24, stiffness: 240 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-[#FCFAFA] rounded-2xl shadow-2xl border-2 border-[#E9EDC9] overflow-hidden flex flex-col my-auto cursor-default"
        >
          {/* Main Stationery Letter Paper Content */}
          <div className="p-6 sm:p-8 lined-paper flex-1 max-h-[80vh] overflow-y-auto space-y-4 relative [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            
            {/* Watermark Heart Background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-4 pointer-events-none">
              <Heart className="w-80 h-80 text-[#523D35] fill-[#523D35]" />
            </div>

            {/* Letter Body Text */}
            <div className="relative z-10 pt-1 min-h-[160px]">
              <div className="font-handwriting text-xl sm:text-2xl text-[#523D35] whitespace-pre-line leading-relaxed selection:bg-[#FFF1F1]">
                {letterContent.loremText}
              </div>
              <div className="text-right font-handwriting text-xl sm:text-2xl text-[#523D35] font-semibold pt-4">
                Cay, 01 August 2026
              </div>
            </div>

            {/* Photo Taped Below Note */}
            <div className="relative mt-8 mb-2 flex justify-center z-10">
              <div className="relative bg-white p-3 pt-5 pb-4 rounded-xs shadow-lg border border-[#E5D7C5] transform rotate-1 hover:rotate-0 transition-transform duration-300 max-w-xs sm:max-w-sm w-full">
                {/* Semi-transparent tape effect at top center */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#E8DCC4]/80 backdrop-blur-xs border border-[#D4A373]/40 shadow-2xs transform -rotate-2 z-20 pointer-events-none" />
                
                {/* Photo Container */}
                <div className="w-full aspect-4/3 bg-[#FAF5EF] rounded-xs border border-[#F0E6D8] overflow-hidden relative shadow-inner">
                  <img
                    src="https://lh3.googleusercontent.com/d/1p4qYgWeMYuuwEd-0ZQahqB9SYpKlhsmx"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://drive.google.com/thumbnail?id=1p4qYgWeMYuuwEd-0ZQahqB9SYpKlhsmx&sz=w1000";
                    }}
                    alt="Our latest pic together!"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Polaroid handwritten caption */}
                <div className="mt-3 text-center font-handwriting text-xl sm:text-2xl text-[#523D35]">
                  Our latest pic together!
                </div>
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};


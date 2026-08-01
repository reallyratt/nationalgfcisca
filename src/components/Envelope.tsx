import React, { useState } from 'react';
import { motion, useMotionValue } from 'motion/react';
import { PerangkoStamp } from './PerangkoStamp';
import { LoveWaxSeal } from './LoveWaxSeal';
import { EnvelopeState, EnvelopeTheme, LetterContent } from '../types';
import { Heart } from 'lucide-react';
import { playUnsealSound, playPaperSlideSound, playJumpPopSound } from '../utils/sound';

interface EnvelopeProps {
  state: EnvelopeState;
  setState: (state: EnvelopeState) => void;
  theme: EnvelopeTheme;
  letterContent: LetterContent;
  language: string;
  onPopOut: () => void;
  soundEnabled: boolean;
}

export const Envelope: React.FC<EnvelopeProps> = ({
  state,
  setState,
  theme,
  letterContent,
  onPopOut,
  soundEnabled,
}) => {
  const [isFlying, setIsFlying] = useState(false);
  const [flyStartY, setFlyStartY] = useState(-110);
  const dragY = useMotionValue(0);

  const isClosed = state === 'closed';
  const isOpen = state === 'opened' || state === 'dragging';

  // Handle clicking on sealed envelope
  const handleOpenEnvelope = () => {
    if (isClosed) {
      playUnsealSound(soundEnabled);
      setState('opening');
      setTimeout(() => {
        setState('opened');
      }, 700);
    }
  };

  // Trigger fly-off animation and popup modal
  const triggerFlyAndPop = () => {
    if (isFlying) return;
    const currentY = dragY.get() || -110;
    setFlyStartY(currentY);
    setIsFlying(true);
    playJumpPopSound(soundEnabled);
    setTimeout(() => {
      onPopOut();
      setIsFlying(false);
    }, 420);
  };

  // Handle drag mechanics
  const handleDrag = (_: unknown, info: { offset: { y: number } }) => {
    if (state === 'closed' || isFlying) return;
    if (state !== 'dragging') setState('dragging');

    const pullDistance = Math.abs(Math.min(0, info.offset.y));

    if (pullDistance > 20 && Math.random() < 0.2) {
      playPaperSlideSound(soundEnabled);
    }

    // Trigger Pop Out when pulled far enough!
    if (pullDistance >= 110) {
      triggerFlyAndPop();
    }
  };

  const handleDragEnd = (_: unknown, info: { offset: { y: number } }) => {
    if (state === 'popped' || isFlying) return;
    
    // If released past threshold or high velocity
    if (Math.abs(info.offset.y) >= 110 || info.offset.y <= -110) {
      triggerFlyAndPop();
    } else {
      setState('opened');
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-6 sm:py-8 select-none">
      
      {/* Main Envelope Body Container - Clean Minimalism 600x400 style aspect ratio */}
      <div 
        className="relative w-[340px] h-[230px] sm:w-[500px] sm:h-[330px] perspective-1000 transition-all duration-500"
        onClick={isClosed ? handleOpenEnvelope : undefined}
      >
        {/* Soft Ambient Shadow */}
        <div className="absolute inset-0 bg-[#523D35]/10 rounded-xl blur-xl transform translate-y-6 scale-95 pointer-events-none" />

        {/* Outer Envelope Container */}
        <div className={`relative w-full h-full rounded-xl shadow-2xl bg-gradient-to-br ${theme.envelopeBg} border-2 border-[#E9EDC9] overflow-visible flex flex-col justify-between`}>
          
          {/* Envelope Inner Subtle Diagonal Pattern */}
          <div className="absolute inset-0 rounded-xl pointer-events-none opacity-20 z-0" style={{ background: 'linear-gradient(135deg, transparent 50%, rgba(82, 61, 53, 0.04) 50%)' }} />

          {/* ========================================================= */}
          {/* INSIDE PAPER (Draggable element)                          */}
          {/* ========================================================= */}
          <div className="absolute left-4 right-4 top-4 bottom-4 overflow-visible pointer-events-none z-10">
            {state !== 'popped' && (
              <motion.div
                drag={isOpen && !isFlying ? "y" : false}
                dragConstraints={{ top: -260, bottom: 0 }}
                dragElastic={0.25}
                onDrag={handleDrag}
                onDragEnd={handleDragEnd}
                animate={
                  isFlying
                    ? { y: [flyStartY, flyStartY - 700], rotate: [0, -4], scale: [1, 0.9], opacity: [1, 1, 0] }
                    : undefined
                }
                transition={
                  isFlying
                    ? { duration: 0.42, ease: [0.25, 0.1, 0.25, 1] }
                    : undefined
                }
                style={!isFlying ? { y: dragY } : undefined}
                className={`${isOpen && !isFlying ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none'} w-full h-[220px] sm:h-[300px] bg-[#FCFAFA] rounded-lg border-2 border-[#D4A373]/60 shadow-xl p-4 sm:p-5 flex flex-col justify-between transform transition-shadow hover:shadow-2xl relative`}
              >
                {/* Paper Body Lines / Preview */}
                <div className="my-1 flex-1 lined-paper p-3 sm:p-4 rounded-sm border border-[#F5E8E0] opacity-95 overflow-hidden flex items-center justify-center text-center">
                  <p className="font-handwriting text-[#523D35] text-base sm:text-lg font-bold leading-relaxed">
                    Happy National Girlfriend Day, Cey!!!
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* ========================================================= */}
          {/* FRONT POCKET PANEL (Layer z-20)                           */}
          {/* Covers bottom ~75% of envelope so letter paper slides out  */}
          {/* from BEHIND it without overlapping address text!          */}
          {/* ========================================================= */}
          <div className={`absolute bottom-0 left-0 right-0 h-[72%] sm:h-[75%] bg-gradient-to-br ${theme.envelopeBg} border-t border-[#E9EDC9] z-20 p-4 sm:p-6 flex items-end justify-between pointer-events-none rounded-b-xl shadow-xs`}>
            
            {/* Receiver / Address Block in Bottom Left of Front Pocket */}
            <div className="space-y-1 sm:space-y-1.5 max-w-[180px] sm:max-w-[260px] pb-0.5">
              <div className="w-32 sm:w-48 h-[1px] bg-[#D4A373] opacity-40 mb-1.5" />
              <div className="text-[9px] sm:text-[11px] font-sans tracking-widest uppercase text-[#8B7E74] font-semibold">
                A letter for:
              </div>
              <h3 className="font-serif italic text-lg sm:text-2xl text-[#523D35] font-normal leading-tight">
                {letterContent.recipient}
              </h3>
              <p className="font-sans text-[10px] sm:text-[11px] text-[#8B7E74] tracking-widest uppercase">
                {letterContent.sender}
              </p>
            </div>

            {/* Squared Perangko (Postage Stamp) in Bottom Right Corner */}
            <div className="pointer-events-auto z-20 transform translate-y-1 sm:translate-y-2">
              <PerangkoStamp recipientName={letterContent.recipient} />
            </div>
          </div>

          {/* ========================================================= */}
          {/* ENVELOPE TOP FLAP (3D Animated Fold)                      */}
          {/* ========================================================= */}
          <motion.div
            initial={false}
            animate={{
              rotateX: isClosed ? 0 : -180,
            }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            style={{
              transformOrigin: 'top center',
              zIndex: (state === 'closed' || state === 'opening') ? 30 : 5,
            }}
            className={`absolute top-0 left-0 right-0 h-[115px] sm:h-[165px] bg-gradient-to-b ${theme.flapBg} border-b border-[#E9EDC9] rounded-t-xl shadow-md flex items-center justify-center clip-path-flap`}
          >
            {/* Triangular flap CSS shape */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polygon points="0,0 100,0 50,100" className="fill-[#FCFAFA]/95 stroke-[#E9EDC9] stroke-[0.8]" />
            </svg>

            {/* Center Red Love Wax Seal holding flap closed */}
            <div className="absolute bottom-1 z-40 transform translate-y-1/2">
              <LoveWaxSeal
                isClosed={isClosed}
                onClick={handleOpenEnvelope}
                waxColor={theme.waxColor}
              />
            </div>
          </motion.div>

        </div>
      </div>

    </div>
  );
};



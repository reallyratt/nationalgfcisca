/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EnvelopeState, EnvelopeTheme, LetterContent, Language } from './types';
import { ENVELOPE_THEMES, INITIAL_LETTER_CONTENT } from './data/envelopeData';
import { Envelope } from './components/Envelope';
import { LetterPopup } from './components/LetterPopup';
import { HeaderControls } from './components/HeaderControls';
import { FloatingHearts } from './components/FloatingHearts';
import { Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [envelopeState, setEnvelopeState] = useState<EnvelopeState>('closed');
  const [theme] = useState<EnvelopeTheme>(ENVELOPE_THEMES[0]);
  const [letterContent, setLetterContent] = useState<LetterContent>(INITIAL_LETTER_CONTENT);
  const [language] = useState<Language>('id');
  const [soundEnabled] = useState<boolean>(true);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);

  // Trigger pop out modal
  const handlePopOut = () => {
    setEnvelopeState('popped');
    setIsPopupOpen(true);
    
    // Heart confetti celebration
    confetti({
      particleCount: 50,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#C1121F', '#F4A261', '#D4A373', '#E9EDC9'],
    });
  };

  // Close modal and restore envelope to opened/closed state
  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setEnvelopeState('opened');
  };

  return (
    <div className="min-h-screen clean-minimalism-bg text-[#523D35] flex flex-col justify-between relative overflow-hidden font-sans select-none">
      
      {/* Background Floating Particles */}
      <FloatingHearts />

      {/* Main Interactive Stage */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 relative z-10 my-auto">
        
        {/* Core Envelope Stage Component */}
        <Envelope
          state={envelopeState}
          setState={setEnvelopeState}
          theme={theme}
          letterContent={letterContent}
          language={language}
          onPopOut={handlePopOut}
          soundEnabled={soundEnabled}
        />

        {/* Revealed Pop-Up Modal */}
        <LetterPopup
          isOpen={isPopupOpen}
          onClose={handleClosePopup}
          letterContent={letterContent}
          setLetterContent={setLetterContent}
          language={language}
        />

      </main>

    </div>
  );
}


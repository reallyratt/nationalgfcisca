import { EnvelopeTheme, LetterContent } from '../types';

export const ENVELOPE_THEMES: EnvelopeTheme[] = [
  {
    id: 'minimal-cream',
    name: 'Minimal Cream',
    envelopeBg: 'from-[#FFFFFF] via-[#FCFAFA] to-[#FDF6F0]',
    flapBg: 'from-[#FCFAFA] to-[#F5E8E0]',
    pocketBg: 'bg-[#FDF6F0]',
    accentColor: 'border-[#E9EDC9] text-[#523D35]',
    waxColor: 'bg-[#C1121F] border-[#A4161A] text-white',
    badgeColor: 'bg-[#523D35] text-[#FDF6F0]',
  },
  {
    id: 'blush-sand',
    name: 'Blush Sand',
    envelopeBg: 'from-[#FFF1F1] via-[#FCE8E6] to-[#F8D7D5]',
    flapBg: 'from-[#FCE8E6] to-[#F8D7D5]',
    pocketBg: 'bg-[#F8D7D5]/40',
    accentColor: 'border-[#F4A261] text-[#523D35]',
    waxColor: 'bg-[#C1121F] border-[#A4161A] text-white',
    badgeColor: 'bg-[#F4A261] text-white',
  },
  {
    id: 'vintage-sage',
    name: 'Soft Sage',
    envelopeBg: 'from-[#F4F6F0] via-[#E9EDC9] to-[#DDE3C2]',
    flapBg: 'from-[#E9EDC9] to-[#DDE3C2]',
    pocketBg: 'bg-[#E9EDC9]/50',
    accentColor: 'border-[#D4A373] text-[#523D35]',
    waxColor: 'bg-[#A4161A] border-[#800F11] text-white',
    badgeColor: 'bg-[#6B705C] text-white',
  },
  {
    id: 'warm-terracotta',
    name: 'Warm Terracotta',
    envelopeBg: 'from-[#FAF2EB] via-[#F5E0D0] to-[#E8C5B0]',
    flapBg: 'from-[#F5E0D0] to-[#E8C5B0]',
    pocketBg: 'bg-[#E8C5B0]/40',
    accentColor: 'border-[#D4A373] text-[#523D35]',
    waxColor: 'bg-[#C1121F] border-[#A4161A] text-white',
    badgeColor: 'bg-[#D4A373] text-white',
  },
];

export const INITIAL_LETTER_CONTENT: LetterContent = {
  recipient: 'Franciska My Lov',
  sender: 'My Heart No. 1, Love District, Cay City, 040506',
  date: 'Feb 14, 2026',
  title: 'A Special Message For You 💌',
  bodyType: 'lorem',
  loremText: `Happy National Girlfriend Day, Cey!!!

Nothing much to say here, besides thank you so much for being the best girlfriend ever! Thank you for always accompanying me. Thank you for staying here with me even though I'm not always easy to be around with.

Einstein once said, God doesn't play dice. That sentence alone could make my mood fly above the sky, because it shows that the universe did set us together on purpose. We're meant to be.

You're the one that made my life fun lately, it's nice, it's good I wanted it to be lasts. I wanna be with you forever and ever.

This letter alone wont enough to express how much you meant to me, but I will not be tired to say thank you for everything!`,
  romanticText: `Happy National Girlfriend Day, Cey!!!

Nothing much to say here, besides thank you so much for being the best girlfriend ever! Thank you for always accompanying me. Thank you for staying here with me even though I'm not always easy to be around with.

Einstein once said, God doesn't play dice. That sentence alone could make my mood fly above the sky, because it shows that the universe did set us together on purpose. We're meant to be.

You're the one that made my life fun lately, it's nice, it's good I wanted it to be lasts. I wanna be with you forever and ever.

This letter alone wont enough to express how much you meant to me, but I will not be tired to say thank you for everything!`,
  customText: `Happy National Girlfriend Day, Cey!!!

Nothing much to say here, besides thank you so much for being the best girlfriend ever! Thank you for always accompanying me. Thank you for staying here with me even though I'm not always easy to be around with.

Einstein once said, God doesn't play dice. That sentence alone could make my mood fly above the sky, because it shows that the universe did set us together on purpose. We're meant to be.

You're the one that made my life fun lately, it's nice, it's good I wanted it to be lasts. I wanna be with you forever and ever.

This letter alone wont enough to express how much you meant to me, but I will not be tired to say thank you for everything!`,
};


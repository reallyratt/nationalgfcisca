export type EnvelopeState = 'closed' | 'opening' | 'opened' | 'dragging' | 'popped';

export interface EnvelopeTheme {
  id: string;
  name: string;
  envelopeBg: string;       // main envelope body
  flapBg: string;           // top flap
  pocketBg: string;         // inside interior color
  accentColor: string;      // borders / details
  waxColor: string;         // wax seal color
  badgeColor: string;       // air mail badge
}

export interface LetterContent {
  recipient: string;
  sender: string;
  date: string;
  title: string;
  bodyType: 'lorem' | 'romantic' | 'custom';
  loremText: string;
  romanticText: string;
  customText: string;
}

export type Language = 'en' | 'id';

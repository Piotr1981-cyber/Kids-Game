
export type GameType = 
  | 'memory' 
  | 'math' 
  | 'colors' 
  | 'words' 
  | 'shapes' 
  | 'patterns' 
  | 'shadows' 
  | 'differences';

export type Language = 'en' | 'pl';

export interface GameInfo {
  id: GameType;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  color: string;
}

export interface Card {
  id: number;
  content: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameProps {
  lang: Language;
  onComplete: () => void;
  onExit?: () => void;
}

export interface BillingInfo {
  model?: string;
  apiKeyPresent: boolean;
  error?: string;
}

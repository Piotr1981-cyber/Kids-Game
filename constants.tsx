
import { GameInfo } from './types';

export const GAMES: GameInfo[] = [
  { 
    id: 'memory', 
    title: { en: 'Animal Memory', pl: 'Pamięć Zwierzątek' }, 
    description: { en: 'Find pairs of happy animals!', pl: 'Znajdź pary wesołych zwierząt!' }, 
    icon: '🐶', 
    color: 'bg-pink-400' 
  },
  { 
    id: 'math', 
    title: { en: 'Fruit Counting', pl: 'Owocowe Liczenie' }, 
    description: { en: 'Add juicy fruits together.', pl: 'Dodawaj soczyste owoce.' }, 
    icon: '🍎', 
    color: 'bg-yellow-400' 
  },
  { 
    id: 'colors', 
    title: { en: 'Color Magic', pl: 'Magia Kolorów' }, 
    description: { en: 'Match colors to labels.', pl: 'Dopasuj kolory do nazw.' }, 
    icon: '🎨', 
    color: 'bg-blue-400' 
  },
  { 
    id: 'words', 
    title: { en: 'Word Builder', pl: 'Budowniczy Słów' }, 
    description: { en: 'Build simple words from letters.', pl: 'Układaj słowa z literek.' }, 
    icon: '🔡', 
    color: 'bg-green-400' 
  },
  { 
    id: 'shapes', 
    title: { en: 'Shape Master', pl: 'Mistrz Kształtów' }, 
    description: { en: 'Identify geometric shapes.', pl: 'Rozpoznawaj figury.' }, 
    icon: '📐', 
    color: 'bg-purple-400' 
  },
  { 
    id: 'patterns', 
    title: { en: 'Logic Puzzles', pl: 'Logiczne Puzzle' }, 
    description: { en: 'Complete the colorful patterns.', pl: 'Uzupełnij kolorowe wzory.' }, 
    icon: '🧩', 
    color: 'bg-orange-400' 
  },
  { 
    id: 'shadows', 
    title: { en: 'Mystery Shadows', pl: 'Tajemnicze Cienie' }, 
    description: { en: 'Who is hiding behind the shadow?', pl: 'Kto ukrywa się w cieniu?' }, 
    icon: '👻', 
    color: 'bg-teal-400' 
  },
  { 
    id: 'differences', 
    title: { en: 'Sharp Eye', pl: 'Bystre Oczko' }, 
    description: { en: 'Find what doesn\'t fit here!', pl: 'Znajdź to, co nie pasuje!' }, 
    icon: '🔍', 
    color: 'bg-red-400' 
  },
];

export const FRUITS = ['🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍒'];
export const ANIMALS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯'];

export const GEMINI_MODEL = 'gemini-2.0-flash-exp';

export const COLORS = {
  en: { '🔴': 'Red', '🔵': 'Blue', '🟢': 'Green', '🟡': 'Yellow', '🟣': 'Purple', '🟠': 'Orange' },
  pl: { '🔴': 'Czerwony', '🔵': 'Niebieski', '🟢': 'Zielony', '🟡': 'Żółty', '🟣': 'Fioletowy', '🟠': 'Pomarańczowy' }
};

export const UI_STRINGS = {
  en: {
    points: 'points',
    back: 'Back',
    greeting: 'Hi! Choose your adventure:',
    subGreeting: 'Every game is a new way to learn and play!',
    footer: '© 2024 Colorful Game Land • Learning through play!',
    playAgain: 'PLAY AGAIN',
    next: 'Next',
    endGame: 'End Game',
    level: 'LEVEL',
    task: 'TASK',
    word: 'WORD',
    correct: 'GREAT!',
    wrong: 'TRY AGAIN!',
    backToMenu: 'BACK TO MENU',
    billingTitle: 'API Information',
    billingModel: 'Model',
    billingApiKey: 'API Key Status',
    billingApiKeyPresent: 'Configured',
    billingApiKeyMissing: 'Not configured',
    billingClose: 'Close',
    billingError: 'Error checking information'
  },
  pl: {
    points: 'punktów',
    back: 'Wróć',
    greeting: 'Cześć! Wybierz swoją przygodę:',
    subGreeting: 'Każda gra to nowa zabawa i nauka!',
    footer: '© 2024 Kolorowa Kraina Gier • Nauka przez zabawę!',
    playAgain: 'ZAGRAJ PONOWNIE',
    next: 'Następne',
    endGame: 'Koniec Gry',
    level: 'POZIOM',
    task: 'ZADANIE',
    word: 'SŁOWO',
    correct: 'SUPER!',
    wrong: 'SPRÓBUJ JESZCZE RAZ!',
    backToMenu: 'WRÓĆ DO MENU',
    billingTitle: 'Informacje o API',
    billingModel: 'Model',
    billingApiKey: 'Status klucza API',
    billingApiKeyPresent: 'Skonfigurowany',
    billingApiKeyMissing: 'Nie skonfigurowany',
    billingClose: 'Zamknij',
    billingError: 'Błąd podczas sprawdzania informacji'
  }
};

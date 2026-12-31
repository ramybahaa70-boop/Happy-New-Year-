export interface TreeMemory {
  id: string;
  slotLabel: string;
  title: string;
  date: string;
  caption: string;
  imageUrl: string | null;
  /** Optional video URL (mp4) for animated video ornaments on the tree */
  videoUrl?: string;
  /** Poster still image shown before video frames decode */
  posterUrl?: string;
  ribbonColor: 'crimson' | 'gold' | 'ivory';
  /** Percentage position relative to the tree SVG container (x: 0-100, y: 0-100) */
  position: { x: number; y: number };
  /** Natural Polaroid tilt in degrees */
  tilt: number;
  /** Decorative foil motif shown when slot awaits a real photo */
  motif: 'star' | 'pine' | 'snowflake' | 'bell';
  /** Optional CSS object-position for crisp portrait/landscape framing inside square frames */
  objectPosition?: string;
}

export const GIFT_CONFIG = {
  passcode: '2027',
  unlockDate: '2027-01-01T00:00:00',
  recipient: 'My Dearest Sister',
  sender: 'Your Brother',
  heroEyebrow: 'Christmas & New Year 2027',
  heroTitle: 'A Tree of Our Memories, Just for You',
  heroSubtitle:
    'From childhood bumper cars to every silly selfie we still take — every ornament holds a piece of our story together.',
  backdropImage: '/src/assets/images/midnight_holiday_backdrop_1798716765899.jpg',
};

export const GREETING_LETTER = {
  date: 'January 1, 2027 · Midnight',
  salutation: 'My Dearest Sister,',
  paragraphs: [
    'Merry Christmas, and happy very first moments of 2027.',
    'Putting these photos together made me smile more than I expected. Going back to us crammed into that bumper car and standing side by side as kids reminds me just how long you have been part of every good memory I have.',
    'We have grown up, changed styles, taken way too many ridiculous selfies, and lived through so much — yet the best part of having you as my sister has never changed: you are always family, always honest, and always someone I am deeply proud to stand beside.',
    'My wish for you in 2027 is gentle mornings, steady peace, dreams that finally open their doors, and laughter loud enough to fill every room you walk into.',
    'No matter how busy life gets or how many new years roll past, I will always be right here cheering for you, protecting you, and grateful to be your brother.',
  ],
  closing: 'Always in your corner, with all my love,',
  signature: 'Your Brother',
  postscript: 'P.S. From childhood days to every laugh we still share — thank you for being my sister.',
};

export const DEFAULT_MEMORIES: TreeMemory[] = [
  {
    id: 'mem-1',
    slotLabel: '01',
    title: 'Bumper Car Days',
    date: 'March 13, 2016',
    caption: 'Back when we thought steering a blue bumper car was the biggest adventure in the world.',
    imageUrl: '/assets/aistudio/bumper_car_2016.jpg',
    ribbonColor: 'crimson',
    position: { x: 50, y: 24 },
    tilt: -3,
    motif: 'star',
    objectPosition: '50% 25%',
  },
  {
    id: 'mem-2',
    slotLabel: '02',
    title: 'Christmas Spirit',
    date: 'Holiday Selfie',
    caption: 'Santa headband, zero seriousness, and still my favorite kind of chaotic sibling energy.',
    imageUrl: '/assets/aistudio/IMG-20261231-WA0050_513b793d.jpg',
    ribbonColor: 'gold',
    position: { x: 34, y: 40 },
    tilt: -6,
    motif: 'pine',
    objectPosition: '50% 34%',
  },
  {
    id: 'mem-3',
    slotLabel: '03',
    title: 'Partners in Crime',
    date: 'Together',
    caption: 'The kind of silly photo only siblings understand — and never delete.',
    imageUrl: '/assets/aistudio/striped_wall_duo.jpg',
    ribbonColor: 'ivory',
    position: { x: 66, y: 40 },
    tilt: 5,
    motif: 'snowflake',
    objectPosition: '50% 28%',
  },
  {
    id: 'mem-4',
    slotLabel: '04',
    title: 'Little Crew',
    date: 'Childhood',
    caption: 'Standing together in front of the boat — smaller jackets, same unbreakable bond.',
    imageUrl: '/assets/aistudio/FB_IMG_1798716045674_3ba50938.jpg',
    ribbonColor: 'gold',
    position: { x: 24, y: 58 },
    tilt: 4,
    motif: 'bell',
    objectPosition: '54% 58%',
  },
  {
    id: 'mem-5',
    slotLabel: '05',
    title: 'Dressed Up & Silly',
    date: 'Memory',
    caption: 'One minute formal, the next minute taking the funniest selfie in the house.',
    imageUrl: '/assets/aistudio/IMG-20261231-WA0046_aed30536.jpg',
    ribbonColor: 'crimson',
    position: { x: 50, y: 55 },
    tilt: -2,
    motif: 'star',
    objectPosition: '50% 28%',
  },
  {
    id: 'mem-6',
    slotLabel: '06',
    title: 'Warm Holiday Cocoa',
    date: 'December 2026',
    caption: 'Wishing you cozy winter nights, warm mugs, and calm days all through the new year.',
    imageUrl: '/src/assets/images/memory_hot_cocoa_1798716766357.jpg',
    ribbonColor: 'ivory',
    position: { x: 76, y: 58 },
    tilt: -5,
    motif: 'pine',
    objectPosition: '50% 50%',
  },
  {
    id: 'mem-7',
    slotLabel: '07',
    title: 'Cozy Winter Nights',
    date: 'December 2026',
    caption: 'May your home always feel warm, bright, and surrounded by people who love you.',
    imageUrl: '/src/assets/images/memory_winter_window_1798716767718.jpg',
    ribbonColor: 'crimson',
    position: { x: 35, y: 74 },
    tilt: 5,
    motif: 'snowflake',
    objectPosition: '50% 50%',
  },
  {
    id: 'mem-8',
    slotLabel: '08',
    title: 'Midnight Sparklers',
    date: 'January 1, 2027',
    caption: 'Here is to a bright, peaceful, and unforgettable 2027 — you deserve every good thing in it.',
    imageUrl: '/src/assets/images/memory_midnight_sparklers_1798716766875.jpg',
    ribbonColor: 'gold',
    position: { x: 65, y: 74 },
    tilt: -4,
    motif: 'bell',
    objectPosition: '50% 50%',
  },
];

export const MEMORIES_STORAGE_KEY = 'sister_christmas_2027_memories_v1';
export const UNLOCK_STORAGE_KEY = 'sister_christmas_2027_unlocked_v1';

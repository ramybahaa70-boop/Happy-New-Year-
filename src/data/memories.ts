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
  recipient: 'My Dearest Love',
  sender: 'Yours Forever',
  heroEyebrow: 'Together Since 2026 · New Year 2027',
  heroTitle: 'A Tree of Us, Made Just for You',
  heroSubtitle:
    'Every ornament holds a photo, a video, and a heartbeat from our 2026 — hung with all my love as we step into forever together.',
  backdropImage: '/src/assets/images/midnight_holiday_backdrop_1798716765899.jpg',
};

export const GREETING_LETTER = {
  date: 'January 1, 2027 · Midnight',
  salutation: 'My Dearest Love,',
  paragraphs: [
    'Merry Christmas, and happy very first moments of 2027.',
    'As the clock strikes twelve tonight, my only wish is simple: that every year waiting ahead of us looks and feels like what we started together in 2026.',
    'Thank you for coming into my life and quietly turning ordinary days into my favorite memories. From holding your hand across the table and laughing at every silly video we recorded, to feeling completely at home simply sitting next to you — loving you has been the sweetest chapter of my life.',
    'I pray that 2027 brings us even closer, fills your heart with calm mornings and brave dreams, and gives us a hundred more videos, photos, and quiet evenings to hang on this tree.',
    'We began our story in 2026, and I honestly hope we spend the rest of our lives side by side — choosing each other through every season, every year, and every midnight still to come.',
  ],
  closing: 'Yours always, in every year ahead,',
  signature: 'With All My Love',
  postscript: 'P.S. Together since 2026 — and I pray it is for the rest of our lives.',
};

export const DEFAULT_MEMORIES: TreeMemory[] = [
  {
    id: 'mem-1',
    slotLabel: '01',
    title: 'Us, Always',
    date: 'Video · 2026',
    caption: 'Every silly second beside you is still my favorite place to be.',
    imageUrl: null,
    videoUrl: '/assets/aistudio/VID-20261229-WA0109_ebba38ab.mp4',
    posterUrl: '/assets/aistudio/poster_wa0109.jpg',
    ribbonColor: 'crimson',
    position: { x: 50, y: 24 },
    tilt: -3,
    motif: 'star',
    objectPosition: '50% 22%',
  },
  {
    id: 'mem-2',
    slotLabel: '02',
    title: 'Always in My Hand',
    date: '2026',
    caption: 'The calmest feeling in the whole world is holding your hand like this.',
    imageUrl: '/assets/aistudio/IMG-20261229-WA0098_d2a25e63.jpg',
    ribbonColor: 'gold',
    position: { x: 34, y: 40 },
    tilt: -6,
    motif: 'pine',
    objectPosition: '50% 52%',
  },
  {
    id: 'mem-3',
    slotLabel: '03',
    title: 'My Safe Place',
    date: 'Video · 2026',
    caption: 'Time slows down completely whenever your head rests right next to mine.',
    imageUrl: null,
    videoUrl: '/assets/aistudio/VID-20261229-WA0101_f3e24fd1.mp4',
    posterUrl: '/assets/aistudio/poster_wa0101.jpg',
    ribbonColor: 'ivory',
    position: { x: 66, y: 40 },
    tilt: 5,
    motif: 'snowflake',
    objectPosition: '50% 24%',
  },
  {
    id: 'mem-4',
    slotLabel: '04',
    title: 'Never Letting Go',
    date: '2026',
    caption: 'Together since 2026 — and I never want to know what life looks like without you.',
    imageUrl: '/assets/aistudio/IMG-20261229-WA0097_1__cf70eae4.jpg',
    ribbonColor: 'gold',
    position: { x: 24, y: 58 },
    tilt: 4,
    motif: 'bell',
    objectPosition: '50% 52%',
  },
  {
    id: 'mem-5',
    slotLabel: '05',
    title: 'Little Moments',
    date: 'Video · 2026',
    caption: 'Even the smallest moments with you turn into memories I replay again and again.',
    imageUrl: null,
    videoUrl: '/assets/aistudio/VID-20261229-WA0100_e8fc1b31.mp4',
    posterUrl: '/assets/aistudio/poster_wa0100.jpg',
    ribbonColor: 'crimson',
    position: { x: 50, y: 55 },
    tilt: -2,
    motif: 'star',
    objectPosition: '50% 28%',
  },
  {
    id: 'mem-6',
    slotLabel: '06',
    title: 'My Favorite Smile',
    date: 'Video · 2026',
    caption: 'Hearing you laugh is genuinely the best sound my 2026 ever gave me.',
    imageUrl: null,
    videoUrl: '/assets/aistudio/VID-20261229-WA0099_8d43d3df.mp4',
    posterUrl: '/assets/aistudio/poster_wa0099.jpg',
    ribbonColor: 'ivory',
    position: { x: 76, y: 58 },
    tilt: -5,
    motif: 'pine',
    objectPosition: '50% 22%',
  },
  {
    id: 'mem-7',
    slotLabel: '07',
    title: 'Cozy Winter Nights',
    date: 'December 2026',
    caption: 'Every cold winter night feels warmer simply knowing you are mine.',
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
    title: 'Into 2027 & Forever',
    date: 'January 1, 2027',
    caption: 'Here is to our first New Year together — and every single year for the rest of our lives.',
    imageUrl: '/src/assets/images/memory_midnight_sparklers_1798716766875.jpg',
    ribbonColor: 'gold',
    position: { x: 65, y: 74 },
    tilt: -4,
    motif: 'bell',
    objectPosition: '50% 50%',
  },
];

export const MEMORIES_STORAGE_KEY = 'love_christmas_2027_memories_v1';
export const UNLOCK_STORAGE_KEY = 'love_christmas_2027_unlocked_v1';

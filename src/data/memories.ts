export interface TreeMemory {
  id: string;
  slotLabel: string;
  title: string;
  date: string;
  caption: string;
  imageUrl: string | null;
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
  /** Unlocks automatically at 12:00 AM on January 1, 2027 (visitor's local time) */
  unlockDate: new Date(2027, 0, 1, 0, 0, 0),
  recipient: 'My Dearest Sister',
  sender: 'Your Brother',
  heroEyebrow: 'Christmas & New Year 2027',
  heroTitle: 'A Tree of Moments Made Just for You',
  heroSubtitle:
    'From childhood days to every laugh we still share — every ornament on this tree holds a piece of our story as we step into 2027 together.',
  backdropImage: '/src/assets/images/midnight_holiday_backdrop_1798716765899.jpg',
};

export const GREETING_LETTER = {
  date: 'January 1, 2027 · Midnight',
  salutation: 'Dearest Sister,',
  paragraphs: [
    'Merry Christmas, and welcome to the very first moments of 2027.',
    'As the clock strikes twelve and a brand new year quietly begins, I wanted to give you something that would never fade in a drawer or disappear in a busy week — a small corner of the night built just for you, decorated with the moments that made life feel warmer.',
    'Looking at these photos side by side — from the little kids racing bumper cars to the goofy selfies we still take today — reminds me how lucky I am to have grown up beside you. Thank you for being my constant shelter in loud seasons, for the laughter that turns ordinary evenings into memories I still replay, and for understanding me in all the ways words sometimes miss.',
    'I pray that 2027 brings you peaceful mornings, brave new dreams, genuine joy that stays long after the lights come down, and every kindness you so freely give to everyone around you.',
    'No matter how much the years change around us, having you as my sister remains the greatest gift I have ever been handed. Whenever you miss our favorite memories, come back to this little tree, turn the lights on, and remember how deeply loved and appreciated you are — tonight and every day of the year ahead.',
  ],
  closing: 'With all my love, always,',
  signature: 'Your Brother',
  postscript: 'P.S. Here is to many more childhood throwbacks, late-night laughs, and matching photos in 2027.',
};

export const DEFAULT_MEMORIES: TreeMemory[] = [
  {
    id: 'mem-1',
    slotLabel: '01',
    title: 'Christmas Cheer',
    date: 'Holiday Selfie',
    caption: 'Santa headbands, warm laughs, and my favorite holiday tradition: acting silly together.',
    imageUrl: '/assets/aistudio/IMG-20261231-WA0050_513b793d.jpg',
    ribbonColor: 'crimson',
    position: { x: 50, y: 24 },
    tilt: -3,
    motif: 'star',
    objectPosition: '50% 24%',
  },
  {
    id: 'mem-2',
    slotLabel: '02',
    title: 'Since Day One',
    date: 'Childhood Throwback',
    caption: 'Little us standing side by side — years flew by, yet we are still the same team.',
    imageUrl: '/assets/aistudio/FB_IMG_1798716045674_3ba50938.jpg',
    ribbonColor: 'gold',
    position: { x: 34, y: 40 },
    tilt: -6,
    motif: 'pine',
    objectPosition: '58% 68%',
  },
  {
    id: 'mem-3',
    slotLabel: '03',
    title: 'Partners in Crime',
    date: 'March 13, 2016',
    caption: 'You behind the wheel of the bumper car while I tried to keep up — still how we roll.',
    imageUrl: '/assets/aistudio/bumper_car_2016.jpg',
    ribbonColor: 'ivory',
    position: { x: 66, y: 40 },
    tilt: 5,
    motif: 'snowflake',
    objectPosition: '50% 12%',
  },
  {
    id: 'mem-4',
    slotLabel: '04',
    title: 'Warm Winter Evenings',
    date: 'December 2026',
    caption: 'Cozy nights, quiet comfort, and the feeling of home whenever you are around.',
    imageUrl: '/src/assets/images/memory_hot_cocoa_1798716766357.jpg',
    ribbonColor: 'gold',
    position: { x: 24, y: 58 },
    tilt: 4,
    motif: 'bell',
    objectPosition: '50% 50%',
  },
  {
    id: 'mem-5',
    slotLabel: '05',
    title: 'Dressed Up & Silly',
    date: 'Favorite Snapshot',
    caption: 'Full suit, cozy leopard hoodie, zero seriousness — only us could pull this off.',
    imageUrl: '/assets/aistudio/IMG-20261231-WA0046_aed30536.jpg',
    ribbonColor: 'crimson',
    position: { x: 50, y: 55 },
    tilt: -2,
    motif: 'star',
    objectPosition: '50% 18%',
  },
  {
    id: 'mem-6',
    slotLabel: '06',
    title: 'Wrapped With Love',
    date: 'Christmas Eve',
    caption: 'Nothing wrapped in paper ever came close to the gift of having you as my sister.',
    imageUrl: '/src/assets/images/memory_wrapped_gifts_1798716766576.jpg',
    ribbonColor: 'ivory',
    position: { x: 76, y: 58 },
    tilt: -5,
    motif: 'pine',
    objectPosition: '50% 50%',
  },
  {
    id: 'mem-7',
    slotLabel: '07',
    title: 'Still My Favorite Duo',
    date: 'Best Memories',
    caption: 'Different places, brighter stripes, same unforgettable sibling energy every single time.',
    imageUrl: '/assets/aistudio/striped_wall_duo.jpg',
    ribbonColor: 'crimson',
    position: { x: 35, y: 74 },
    tilt: 5,
    motif: 'snowflake',
    objectPosition: '50% 18%',
  },
  {
    id: 'mem-8',
    slotLabel: '08',
    title: 'First Sparks of 2027',
    date: 'January 1, 2027',
    caption: 'Here is to midnight wishes, brighter days, and all the laughter waiting ahead.',
    imageUrl: '/src/assets/images/memory_midnight_sparklers_1798716766875.jpg',
    ribbonColor: 'gold',
    position: { x: 65, y: 74 },
    tilt: -4,
    motif: 'bell',
    objectPosition: '50% 50%',
  },
];

export const MEMORIES_STORAGE_KEY = 'sister_christmas_2027_memories_v2';
export const UNLOCK_STORAGE_KEY = 'sister_christmas_2027_unlocked_v1';

export type PoseTarget = 'qiyam' | 'ruku' | 'sujood' | 'jalsa' | 'none';

export interface PracticeStep {
  id: string;
  title: string;
  instruction: string;
  pose: PoseTarget;
  arabic?: string;
  transliteration?: string;
  meaning?: string;
  holdMs?: number;
}

export const WUDU_STEPS: PracticeStep[] = [
  {
    id: 'wudu-1',
    title: 'Intention',
    instruction: 'Make niyyah (intention) in your heart to perform wudu for salah.',
    pose: 'none',
  },
  {
    id: 'wudu-2',
    title: 'Bismillah',
    instruction: 'Say Bismillah before starting.',
    pose: 'none',
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillah',
    meaning: 'In the name of Allah',
  },
  {
    id: 'wudu-3',
    title: 'Wash hands',
    instruction: 'Wash both hands up to the wrists three times.',
    pose: 'none',
  },
  {
    id: 'wudu-4',
    title: 'Rinse mouth',
    instruction: 'Rinse the mouth three times.',
    pose: 'none',
  },
  {
    id: 'wudu-5',
    title: 'Rinse nose',
    instruction: 'Sniff water into the nose and blow it out three times.',
    pose: 'none',
  },
  {
    id: 'wudu-6',
    title: 'Wash face',
    instruction: 'Wash the entire face three times, from hairline to chin and ear to ear.',
    pose: 'none',
  },
  {
    id: 'wudu-7',
    title: 'Wash arms',
    instruction: 'Wash the right arm then left arm up to and including the elbows, three times each.',
    pose: 'none',
  },
  {
    id: 'wudu-8',
    title: 'Wipe head',
    instruction: 'Wipe the head once with wet hands from front to back.',
    pose: 'none',
  },
  {
    id: 'wudu-9',
    title: 'Wipe ears',
    instruction: 'Wipe the inside and outside of both ears once.',
    pose: 'none',
  },
  {
    id: 'wudu-10',
    title: 'Wash feet',
    instruction: 'Wash the right foot then left foot up to the ankles, three times each.',
    pose: 'none',
  },
];

export const TWO_RAKAH_STEPS: PracticeStep[] = [
  {
    id: 'r1-takbir',
    title: 'Takbir',
    instruction: 'Stand facing the qibla. Raise your hands to ear level and say Allahu Akbar.',
    pose: 'qiyam',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    meaning: 'Allah is the Greatest',
    holdMs: 1200,
  },
  {
    id: 'r1-opening',
    title: 'Opening supplication',
    instruction: 'Place right hand over left on chest. Recite the opening dua quietly.',
    pose: 'qiyam',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ...',
    transliteration: 'Subhanaka Allahumma wa bihamdika...',
    meaning: 'Glory and praise be to You, O Allah',
    holdMs: 2000,
  },
  {
    id: 'r1-fatiha',
    title: 'Al-Fatiha',
    instruction: 'Recite Surah Al-Fatiha.',
    pose: 'qiyam',
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    transliteration: 'Bismillah ir-Rahman ir-Raheem',
    meaning: 'In the name of Allah, the Most Gracious, the Most Merciful',
    holdMs: 3000,
  },
  {
    id: 'r1-surah',
    title: 'Short surah',
    instruction: 'Recite a short surah, such as Al-Ikhlas.',
    pose: 'qiyam',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    transliteration: 'Qul huwa Allahu ahad',
    meaning: 'Say: He is Allah, the One',
    holdMs: 2500,
  },
  {
    id: 'r1-ruku',
    title: 'Ruku',
    instruction: 'Say Allahu Akbar and bow. Place hands on knees, back straight.',
    pose: 'ruku',
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    transliteration: 'Subhana Rabbiyal Adheem',
    meaning: 'Glory be to my Lord, the Magnificent',
    holdMs: 2000,
  },
  {
    id: 'r1-qawmah',
    title: 'Rising from ruku',
    instruction: 'Rise saying Sami Allahu liman hamidah, then Rabbana lakal hamd.',
    pose: 'qiyam',
    arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
    transliteration: 'Sami Allahu liman hamidah',
    meaning: 'Allah hears those who praise Him',
    holdMs: 1500,
  },
  {
    id: 'r1-sujood-1',
    title: 'First sujood',
    instruction: 'Say Allahu Akbar and prostrate. Forehead, nose, palms, knees, and toes touch the ground.',
    pose: 'sujood',
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
    transliteration: 'Subhana Rabbiyal A\'la',
    meaning: 'Glory be to my Lord, the Most High',
    holdMs: 2000,
  },
  {
    id: 'r1-jalsa',
    title: 'Between sujoods',
    instruction: 'Sit briefly between the two prostrations.',
    pose: 'jalsa',
    holdMs: 1000,
  },
  {
    id: 'r1-sujood-2',
    title: 'Second sujood',
    instruction: 'Prostrate again with the same words.',
    pose: 'sujood',
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
    transliteration: 'Subhana Rabbiyal A\'la',
    meaning: 'Glory be to my Lord, the Most High',
    holdMs: 2000,
  },
  {
    id: 'r1-stand-r2',
    title: 'Second rak\'ah — stand',
    instruction: 'Say Allahu Akbar and stand for the second rak\'ah.',
    pose: 'qiyam',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    meaning: 'Allah is the Greatest',
    holdMs: 1200,
  },
  {
    id: 'r2-fatiha',
    title: 'Al-Fatiha',
    instruction: 'Recite Al-Fatiha again.',
    pose: 'qiyam',
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    transliteration: 'Bismillah ir-Rahman ir-Raheem',
    meaning: 'In the name of Allah, the Most Gracious, the Most Merciful',
    holdMs: 3000,
  },
  {
    id: 'r2-surah',
    title: 'Short surah',
    instruction: 'Recite a short surah.',
    pose: 'qiyam',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    transliteration: 'Qul huwa Allahu ahad',
    meaning: 'Say: He is Allah, the One',
    holdMs: 2500,
  },
  {
    id: 'r2-ruku',
    title: 'Ruku',
    instruction: 'Bow as before.',
    pose: 'ruku',
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    transliteration: 'Subhana Rabbiyal Adheem',
    meaning: 'Glory be to my Lord, the Magnificent',
    holdMs: 2000,
  },
  {
    id: 'r2-qawmah',
    title: 'Rising from ruku',
    instruction: 'Rise from ruku with praise.',
    pose: 'qiyam',
    holdMs: 1500,
  },
  {
    id: 'r2-sujood-1',
    title: 'First sujood',
    instruction: 'Prostrate.',
    pose: 'sujood',
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
    transliteration: 'Subhana Rabbiyal A\'la',
    meaning: 'Glory be to my Lord, the Most High',
    holdMs: 2000,
  },
  {
    id: 'r2-jalsa',
    title: 'Between sujoods',
    instruction: 'Sit briefly.',
    pose: 'jalsa',
    holdMs: 1000,
  },
  {
    id: 'r2-sujood-2',
    title: 'Second sujood',
    instruction: 'Prostrate again.',
    pose: 'sujood',
    holdMs: 2000,
  },
  {
    id: 'tashahhud',
    title: 'Tashahhud',
    instruction: 'Sit for the final sitting and recite the tashahhud.',
    pose: 'jalsa',
    arabic: 'التَّحِيَّاتُ لِلَّهِ...',
    transliteration: 'At-tahiyyatu lillah...',
    meaning: 'All greetings are for Allah',
    holdMs: 3500,
  },
  {
    id: 'salawat',
    title: 'Salawat',
    instruction: 'Send blessings upon the Prophet ﷺ.',
    pose: 'jalsa',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ',
    transliteration: 'Allahumma salli ala Muhammad',
    meaning: 'O Allah, send blessings upon Muhammad',
    holdMs: 2500,
  },
  {
    id: 'taslim',
    title: 'Taslim',
    instruction: 'Turn right and say Assalamu alaikum, then left.',
    pose: 'jalsa',
    arabic: 'السَّلَامُ عَلَيْكُمْ',
    transliteration: 'Assalamu alaikum',
    meaning: 'Peace be upon you',
    holdMs: 2000,
  },
];

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  steps: PracticeStep[];
  usesCamera: boolean;
}

export const LESSONS: Lesson[] = [
  {
    id: 'wudu',
    title: 'Wudu',
    subtitle: 'Purification before prayer',
    steps: WUDU_STEPS,
    usesCamera: false,
  },
  {
    id: 'two-rakah',
    title: '2 Rak\'ah Practice',
    subtitle: 'Learn the movements and recitation',
    steps: TWO_RAKAH_STEPS,
    usesCamera: true,
  },
];

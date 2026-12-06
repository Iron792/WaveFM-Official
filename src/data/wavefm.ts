export type PaletteId = 'crimson' | 'emerald' | 'cobalt' | 'amber' | 'violet';

export interface PaletteOption {
  id: PaletteId;
  name: string;
  swatchDark: string;
  swatchLight: string;
}

export const PALETTES: PaletteOption[] = [
  { id: 'crimson', name: 'Crimson', swatchDark: '#FF4D6D', swatchLight: '#D9264B' },
  { id: 'emerald', name: 'Emerald', swatchDark: '#34D399', swatchLight: '#059669' },
  { id: 'cobalt', name: 'Cobalt', swatchDark: '#60A5FA', swatchLight: '#2563EB' },
  { id: 'amber', name: 'Amber', swatchDark: '#FBBF24', swatchLight: '#C86D00' },
  { id: 'violet', name: 'Violet', swatchDark: '#A78BFA', swatchLight: '#6D28D9' },
];

export interface RadioStation {
  id: string;
  name: string;
  city: string;
  state: string;
  frequency: number;
  codec: string;
  bitrate: string;
  genre: 'Bollywood' | 'Indie' | 'Retro' | 'News' | 'Regional';
  nowPlaying: string;
  mode: 'Online' | 'FM Chip';
}

export const HERO_STATIONS: RadioStation[] = [
  {
    id: 'big-927',
    name: 'BIG 92.7 FM',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    frequency: 92.7,
    codec: '128 kbps AAC',
    bitrate: '128 kbps',
    genre: 'Bollywood',
    nowPlaying: 'Suhaana Safar · Morning Drive',
    mode: 'Online',
  },
  {
    id: 'mirchi-983',
    name: 'Radio Mirchi 98.3',
    city: 'Mumbai',
    state: 'Maharashtra',
    frequency: 98.3,
    codec: '128 kbps AAC',
    bitrate: '128 kbps',
    genre: 'Bollywood',
    nowPlaying: 'Mirchi Top 20 · Live Studio',
    mode: 'Online',
  },
  {
    id: 'vividh-1035',
    name: 'Vividh Bharati 103.5',
    city: 'All India Radio',
    state: 'National',
    frequency: 103.5,
    codec: '96 kbps HLS',
    bitrate: '96 kbps',
    genre: 'Retro',
    nowPlaying: 'Chhaya Geet · Classic Vinyl Hour',
    mode: 'Online',
  },
  {
    id: 'red-935',
    name: 'RED FM 93.5',
    city: 'New Delhi',
    state: 'Delhi',
    frequency: 93.5,
    codec: '128 kbps AAC',
    bitrate: '128 kbps',
    genre: 'Indie',
    nowPlaying: 'Indie Hain Hum · Evening Sessions',
    mode: 'Online',
  },
];

export const DIRECTORY_STATIONS: RadioStation[] = [
  ...HERO_STATIONS,
  {
    id: 'air-fm-gold',
    name: 'AIR FM Gold 106.4',
    city: 'New Delhi',
    state: 'Delhi',
    frequency: 106.4,
    codec: '96 kbps HLS',
    bitrate: '96 kbps',
    genre: 'News',
    nowPlaying: 'Samachar Prabhat · Akashvani',
    mode: 'Online',
  },
  {
    id: 'hello-fm-chennai',
    name: 'Hello FM 106.4',
    city: 'Chennai',
    state: 'Tamil Nadu',
    frequency: 106.4,
    codec: '128 kbps AAC',
    bitrate: '128 kbps',
    genre: 'Regional',
    nowPlaying: 'Ilaiyaraaja Acoustic Hour',
    mode: 'Online',
  },
  {
    id: 'club-fm-kochi',
    name: 'Club FM 94.3',
    city: 'Kochi',
    state: 'Kerala',
    frequency: 94.3,
    codec: '128 kbps AAC',
    bitrate: '128 kbps',
    genre: 'Regional',
    nowPlaying: 'Malayalam Melody Drive',
    mode: 'Online',
  },
  {
    id: 'friends-fm-kolkata',
    name: 'Friends 91.9 FM',
    city: 'Kolkata',
    state: 'West Bengal',
    frequency: 91.9,
    codec: '128 kbps AAC',
    bitrate: '128 kbps',
    genre: 'Regional',
    nowPlaying: 'Bangla Acoustic & Classics',
    mode: 'Online',
  },
];

export const INDIAN_STATES = [
  'All States',
  'Madhya Pradesh',
  'Maharashtra',
  'Delhi',
  'Tamil Nadu',
  'Kerala',
  'West Bengal',
];

export interface FeatureCardItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  description: string;
  detail: string;
  visualType:
    | 'opensource'
    | 'dualfm'
    | 'directory'
    | 'dial'
    | 'material3'
    | 'media3'
    | 'sleep'
    | 'lightweight';
}

export const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: 'opensource',
    index: '01 / 08',
    tag: 'Open Source',
    title: '100% Free, Open-Source & Ad-Free',
    description:
      'No banner ads, no audio pre-rolls, no telemetry SDKs, and no subscription paywalls. Every line of Kotlin and Compose code lives publicly on GitHub.',
    detail: 'Zero trackers · MIT / Open source',
    visualType: 'opensource',
  },
  {
    id: 'dualfm',
    index: '02 / 08',
    tag: 'Online + Hardware',
    title: 'Dual Online & Offline FM',
    description:
      'Stream crystal-clear internet stations anywhere, or plug in 3.5mm wired earphones as an FM antenna to tune local airwaves completely offline.',
    detail: 'Internet stream + 3.5mm FM chip',
    visualType: 'dualfm',
  },
  {
    id: 'directory',
    index: '03 / 08',
    tag: 'All-India Radio',
    title: 'All-India & Regional Directory',
    description:
      'Curated Indian favorites paired with the live Radio Browser API spanning all 28 States and 8 Union Territories—from Vividh Bharati to city FM.',
    detail: '28 States · 8 UTs · Instant search',
    visualType: 'directory',
  },
  {
    id: 'dial',
    index: '04 / 08',
    tag: 'Tactile Tuner',
    title: 'Interactive Frequency Dial',
    description:
      'Glide smoothly across 87.5–108.0 MHz with custom precision tick marks, subtle detent haptic feedback, and instant frequency lock.',
    detail: '87.5 – 108.0 MHz · Haptic ticks',
    visualType: 'dial',
  },
  {
    id: 'material3',
    index: '05 / 08',
    tag: 'Design Craft',
    title: 'Material 3 & Pure AMOLED Black',
    description:
      'Adapts to your Android wallpaper with Material You dynamic color, crisp daytime Light Mode, and true #000000 OLED dark surfaces.',
    detail: 'Dynamic Color · #000000 OLED',
    visualType: 'material3',
  },
  {
    id: 'media3',
    index: '06 / 08',
    tag: 'Playback Engine',
    title: 'Media3 & Rich Notifications',
    description:
      'Rock-solid background playback powered by Jetpack Media3 with native HLS .m3u8 support, live ICY track metadata, and Canvas notification art.',
    detail: 'ExoPlayer Media3 · HLS · ICY',
    visualType: 'media3',
  },
  {
    id: 'sleep',
    index: '07 / 08',
    tag: 'Night Listening',
    title: 'Sleep Timer & Inline Controls',
    description:
      'Set a 15 to 60 minute timer with a gentle 5-second audio fade-out so playback never cuts abruptly, paired with a synced hardware volume slider.',
    detail: '15–60 min · 5s smooth fade-out',
    visualType: 'sleep',
  },
  {
    id: 'lightweight',
    index: '08 / 08',
    tag: 'Performance',
    title: 'Tiny APK & 60–144Hz Smooth',
    description:
      'Built without bloated third-party frameworks. R8 full-mode shrinking keeps the APK featherweight while Jetpack Compose renders without jank.',
    detail: 'R8 Full Mode · 120–144Hz native',
    visualType: 'lightweight',
  },
];

export interface InterfaceScreenTab {
  id: 'tuner' | 'directory' | 'sleep';
  number: string;
  label: string;
  title: string;
  description: string;
}

export const INTERFACE_SCREENS: InterfaceScreenTab[] = [
  {
    id: 'tuner',
    number: '01',
    label: 'Tuner Player',
    title: 'Tuner Player',
    description:
      'Ambient primary gradient fading seamlessly into pure AMOLED black, a hero monospace frequency readout, tactile dial, inline hardware volume slider, and live codec metadata.',
  },
  {
    id: 'directory',
    number: '02',
    label: 'Indian Directory',
    title: 'Indian Directory',
    description:
      'Searchable station directory organized across Bollywood, Indie, Retro, News, and Favorites—plus an instant All-States Regional picker covering every state and UT.',
  },
  {
    id: 'sleep',
    number: '03',
    label: 'Sleep & Streams',
    title: 'Sleep & Streams',
    description:
      'Configurable sleep timer with a smooth 5-second volume fade-out, live ICY stream inspection, and direct Custom Stream URL input for personal HLS or Icecast links.',
  },
];

export interface WhyItem {
  id: string;
  title: string;
  description: string;
  meta: string;
}

export const WHY_WAVEFM: WhyItem[] = [
  {
    id: 'open-source',
    title: 'Open-source by design',
    description:
      'Inspect every Kotlin file, verify zero telemetry, or compile your own signed build via GitHub Actions. No hidden trackers, ads, or dark patterns.',
    meta: 'Public GitHub repository',
  },
  {
    id: 'indian-airwaves',
    title: 'Built for Indian airwaves',
    description:
      'Curated with care for Indian listeners—from Akashvani & Vividh Bharati classics to local city FM channels and state-by-state regional stations.',
    meta: '28 States & 8 Union Territories',
  },
  {
    id: 'featherweight',
    title: 'Featherweight & 120Hz smooth',
    description:
      'No bloated webviews or ad SDKs weighing down your phone. Pure native Kotlin, Jetpack Compose, and Media3 tuned for instant cold starts.',
    meta: 'Native Kotlin + Media3',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'install',
    question: 'How do I install WaveFM on Android?',
    answer:
      'Download the latest signed APK directly from the Releases section or GitHub Releases page. Open the downloaded file on any Android 7.0+ device, allow installation from your browser or file manager if prompted, and launch WaveFM—no account or sign-in required.',
  },
  {
    id: 'offline-fm',
    question: 'Does Offline FM require wired earphones?',
    answer:
      'Yes. On Android phones equipped with an internal FM receiver chip, plugging in standard 3.5mm wired earphones acts as the physical radio antenna for offline reception without mobile data. Online radio streaming works over Wi-Fi or mobile data with any Bluetooth headphones, speakers, or phone speakers.',
  },
  {
    id: 'indian-stations',
    question: 'Which Indian and regional radio stations are supported?',
    answer:
      'WaveFM ships with a curated lineup of popular Indian stations—including Vividh Bharati, Akashvani / AIR FM Gold, Radio Mirchi, BIG FM, and RED FM—and connects to the open Radio Browser directory so you can filter live streams across all 28 Indian States and 8 Union Territories in Hindi, Tamil, Telugu, Malayalam, Bengali, Marathi, Kannada, Punjabi, and more.',
  },
  {
    id: 'custom-stream',
    question: 'Can I add my own custom radio stream URL?',
    answer:
      'Yes. From the Sleep & Streams sheet inside the app, you can paste any direct AAC, MP3, Icecast, Shoutcast, or HLS (.m3u8) stream URL, assign it a station name, and play or favorite it alongside built-in stations with full Media3 background notification support.',
  },
  {
    id: 'free-open-source',
    question: 'Is WaveFM really free, ad-free, and open source?',
    answer:
      'Completely. WaveFM has no banner ads, no interstitial popups, no audio pre-rolls injected by the app, no analytics SDKs, and no paid pro tier. The entire source code is publicly available on GitHub for anyone to audit, fork, or contribute to.',
  },
];

export const LINKS = {
  github: 'https://github.com/iron792/WaveFM',
  releases: 'https://github.com/iron792/WaveFM/releases',
  latestReleaseApi: 'https://api.github.com/repos/iron792/WaveFM/releases/latest',
  webApp: 'https://wavefm.vercel.app',
  telegram: 'https://t.me/dev_iron7',
  coffee: 'https://buymeacoffee.com/iron7',
  author: 'https://iron7.me/',
};

export interface ReleaseInfo {
  tagName: string;
  name: string;
  publishedAt: string;
  apkSize: string;
  downloadUrl: string;
  releaseUrl: string;
  highlights: string[];
  isLive: boolean;
}

export const FALLBACK_RELEASE: ReleaseInfo = {
  tagName: 'v1.0.0',
  name: 'WaveFM v1.0.0 — Open Source Release',
  publishedAt: 'Initial Public Release',
  apkSize: '4.6 MB APK',
  downloadUrl: 'https://github.com/iron792/WaveFM/releases/latest',
  releaseUrl: 'https://github.com/iron792/WaveFM/releases',
  highlights: [
    'Dual Online & Offline 3.5mm FM hardware tuner support',
    'All-India Regional State Selector across 28 States & 8 UTs',
    'Material 3 Dynamic Color with Light Mode & Pure AMOLED Black',
    'Jetpack Media3 HLS (.m3u8) playback, ICY metadata & Sleep Timer',
  ],
  isLive: false,
};

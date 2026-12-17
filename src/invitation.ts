// Single source of truth for the wedding details, the guest-name logic and the WhatsApp message.
// The admin link generator and every section of the site read from here.

export const GROOM_NAME = 'විහඟ';
export const BRIDE_NAME = 'චමෝදි';
export const GROOM_FULL_NAME = 'විහඟ සංකල්ප';
export const BRIDE_FULL_NAME = 'චමෝදි නිසංසලා';
export const GROOM_PARENTS = 'කිරිමාන්න මහතා සහ මහත්මිය';
export const BRIDE_PARENTS = 'රණසිංහ මහතා සහ මහත්මිය';
/** How the couple is written on the site: bride first, as on the printed card ("චමෝදි හා විහඟ"). */
export const COUPLE = `${BRIDE_NAME} & ${GROOM_NAME}`;

export const WEDDING = {
  /** Poruwa ceremony time, used by the countdown. */
  date: new Date('2027-01-16T10:30:00+05:30'),
  year: '2027',
  month: 'ජනවාරි',
  day: '16',
  weekday: 'සෙනසුරාදා',
  dateLong: '2027 ජනවාරි 16 සෙනසුරාදා',
  dateDots: '16 . 01 . 2027',
  dateSlash: '16/01/2027',
  hours: 'පෙ.ව. 10.00 සිට ප.ව. 4.00 දක්වා',
  poruwa: 'පෙ.ව. 10.30',
  venue: 'Vinrich Lake Resort',
  address: 'දුවවත්ත පාර, මඩපාත, පිළියන්දල',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Vinrich+Lake+Resort+Madapatha+Piliyandala',
};

/** Shown in place of the wishes section. */
export const DRESS_CODE = {
  theme: 'Garden Party',
  note: 'We’d love our guests to wear colors inspired by our palette',
  noteSinhala: 'අපගේ වර්ණ තේමාවට ගැළපෙන වර්ණවලින් සැරසී පැමිණෙන ලෙස ආදරයෙන් ඉල්ලා සිටිමු.',
  image: '/dress-code.webp',
  palette: [
    { name: 'Champagne', color: '#E6D3B3' },
    { name: 'Dusty Pink', color: '#C98B8B' },
    { name: 'Sage', color: '#A3B8A4' },
    { name: 'Olive Green', color: '#6F8B5B' },
    { name: 'Taupe', color: '#B8A39C' },
    { name: 'Brown', color: '#7A522F' },
    { name: 'Charcoal', color: '#2F2B2B' },
  ],
};

export const CONTACTS = [
  { name: 'සඳලි', relation: 'මනාලියගේ සහෝදරිය', phone: '0775981054' },
  { name: 'විසල්', relation: 'මනාලයාගේ සහෝදරයා', phone: '0728510511' },
];

/** 0775981054 -> 94775981054 for wa.me / tel links. */
export const intlPhone = (local: string) => `94${local.replace(/\D/g, '').replace(/^0/, '')}`;

// ---------------------------------------------------------------------------
// Guest prefixes
// ---------------------------------------------------------------------------

export type PrefixKey = 'mr' | 'mrs' | 'miss' | 'mrmrs' | 'family' | 'dear';

export const PREFIXES: Record<PrefixKey, { label: string; display: (name: string) => string }> = {
  mr:     { label: 'මහතා (Mr.)',        display: n => `${n} මහතා` },
  mrs:    { label: 'මහත්මිය (Mrs.)',    display: n => `${n} මහත්මිය` },
  miss:   { label: 'මෙනවිය (Miss)',     display: n => `${n} මෙනවිය` },
  mrmrs:  { label: 'මහතා සහ මහත්මිය (Mr. & Mrs.)', display: n => `${n} මහතා සහ මහත්මිය` },
  family: { label: 'පවුලේ සැම (Family)', display: n => `${n} සහ පවුලේ සැම` },
  // "Dear" is a message style, not a title: the greeting already starts with "Dear",
  // so the display name is just the name and "Dear Dear …" can never happen.
  dear:   { label: 'ආදරණීය (Dear)',     display: n => n },
};

export const PREFIX_ORDER: PrefixKey[] = ['mr', 'mrs', 'miss', 'mrmrs', 'family', 'dear'];

// Older links carried the English prefix text; keep them working.
const LEGACY: Record<string, PrefixKey> = {
  'Mr.': 'mr', 'Mrs.': 'mrs', 'Miss': 'miss', 'Mr. & Mrs.': 'mrmrs', 'Family': 'family', 'Dear': 'dear',
};

export const toPrefixKey = (value: string | null | undefined): PrefixKey | null => {
  if (!value) return null;
  if (value in PREFIXES) return value as PrefixKey;
  return LEGACY[value] ?? null;
};

/** "Mr. Sanjaya", "Sanjaya and Family", "Mr. & Mrs. Perera", "Sanjaya" (Dear) */
export const displayName = (key: PrefixKey, name: string) => PREFIXES[key].display(name.trim());

/** Sentence shown on the website. */
export const inviteSentence = (key: PrefixKey, name: string) =>
  `අපගේ විශේෂ දිනය අප සමඟ සැමරීමට ${displayName(key, name)} හට සාදරයෙන් ආරාධනා කරමු.`;

/** First line of the WhatsApp message. "Dear" is added here only, never in the display name. */
export const greeting = (key: PrefixKey, name: string) => `ආදරණීය ${displayName(key, name)} ❤️`;

export const buildMessage = (key: PrefixKey, name: string, link: string) => `${greeting(key, name)}

අප දෙදෙනා එක්ව නව ජීවන ගමනක් ආරම්භ කරන, අපගේ ජීවිතයේ විශේෂිතම දිනය සැමරීමට ප්‍රීතිමත් හදවත්වලින් යුතුව ඔබට සාදරයෙන් ආරාධනා කරමු.

අපගේ විවාහ ආරාධනා පත්‍රය සහ සියලු විස්තර පහත සබැඳිය හරහා නරඹන්න 🌐:

${link}

ඔබගේ පැමිණීම අපට ඉමහත් සතුටක් වන අතර, මෙම සුන්දර මොහොත ඔබ සමඟ සැමරීමට ලැබීම අපට මහත් ගෞරවයකි.

ආදරයෙන්,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;

// ---------------------------------------------------------------------------
// Reserved seats + links
// ---------------------------------------------------------------------------

export const MAX_SEATS = 20;

/** Reserved seat count from the URL; null when absent or invalid. */
export const parseSeats = (value: string | null): number | null => {
  const n = parseInt(value ?? '', 10);
  return Number.isFinite(n) && n >= 1 && n <= MAX_SEATS ? n : null;
};

/**
 * {baseURL}/{guestName}?prefix=mr&seats=2
 * The name is URL-encoded so spaces, "&", "/", "?" and non-Latin letters are safe.
 * "Dear" is the default, so it is left out of the URL.
 */
export const buildLink = (origin: string, key: PrefixKey, name: string, seats?: number | null) => {
  const url = new URL(`/${encodeURIComponent(name.trim())}`, origin);
  if (key !== 'dear') url.searchParams.set('prefix', key);
  if (seats) url.searchParams.set('seats', String(seats));
  return url.toString();
};

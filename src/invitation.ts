// Wedding details and the guest-name logic shared by the invitation and the /admin link generator.

export const GROOM_NAME = 'Dilan';
export const BRIDE_NAME = 'Sanduni';

export const GROOM_PARENTS = ['P L G N Rathanasena', 'R G Kanthi Gunasinghe'] as const;
export const BRIDE_PARENTS = ['D G T Dinamithre', 'A G V K Dinamithre'] as const;

export const WEDDING_START = new Date('2027-01-28T09:30:00+05:30');
export const WEDDING_DATE_LONG = 'Thursday, 28th January 2027';
export const WEDDING_DATE_SHORT = '28 . 01 . 2027';
export const WEDDING_TIME = '9.30 a.m. – 4.30 p.m.';

export const VENUE_NAME = "Earl's Regency Hotel";
export const VENUE_LINES = ['Thennekumbura', 'Kandy'] as const;
export const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Earl's+Regency+Hotel+Thennekumbura+Kandy";

export const PHOTOS = {
  intro: '/a/efae7ea4-dd3b-45a5-ac42-c431e7bfb2d3.jpeg',
  hero: '/a/4227377c-628e-4222-8191-056add0cfc05.jpeg',
  countdown: '/a/70f30f68-b3b0-434f-94e6-fbe34e9a0e72.jpeg',
  couple: '/a/dcde4fe4-4b44-4549-8727-78cf491395e4.jpeg',
  event: '/a/fcb9244a-0ba7-4a8c-be98-0d256fff4f87.jpeg',
  bride: '/a/4b307043-8424-4188-b1c7-f69566853e3a.jpeg',
} as const;

export const GALLERY = [PHOTOS.hero, PHOTOS.couple, PHOTOS.intro, PHOTOS.event, PHOTOS.countdown, PHOTOS.bride];

export const BACKGROUND_SONG = '/abcd.mp3';

// ---------------------------------------------------------------------------
// Guest names
// ---------------------------------------------------------------------------

export type PrefixKey = 'mr' | 'mrs' | 'miss' | 'mrmrs' | 'family' | 'dear';

export const PREFIXES: Record<PrefixKey, { label: string; display: (name: string) => string }> = {
  mr: { label: 'Mr.', display: (n) => `Mr. ${n}` },
  mrs: { label: 'Mrs.', display: (n) => `Mrs. ${n}` },
  miss: { label: 'Miss', display: (n) => `Miss ${n}` },
  mrmrs: { label: 'Mr. & Mrs.', display: (n) => `Mr. & Mrs. ${n}` },
  family: { label: 'Family', display: (n) => `${n} and Family` },
  // "Dear" is a message style, not part of the name: the greeting already starts with "Dear".
  dear: { label: 'Dear', display: (n) => n },
};

export const PREFIX_ORDER: PrefixKey[] = ['mr', 'mrs', 'miss', 'mrmrs', 'family', 'dear'];

export const toPrefixKey = (value: string | null | undefined): PrefixKey | null =>
  value && value in PREFIXES ? (value as PrefixKey) : null;

/** "Mr. Sanjaya", "Mr. & Mrs. Perera", "Sanjaya and Family", "Sanjaya" (Dear) */
export const displayName = (key: PrefixKey, name: string) => PREFIXES[key].display(name.trim());

/** "Dear Mr. Sanjaya ❤️". Never "Dear Dear Sanjaya". */
export const greeting = (key: PrefixKey, name: string) => `Dear ${displayName(key, name)} ❤️`;

/**
 * Personalised link: {baseURL}/{guestName}, e.g. https://yourdomain.com/Sanjaya
 * The name is URL-encoded, so spaces and symbols are safe. The prefix travels as ?p=
 * so the site can show "Mr. Sanjaya"; it is left out for "Dear", which needs none.
 */
export const buildLink = (origin: string, key: PrefixKey, name: string) => {
  const url = new URL(`/${encodeURIComponent(name.trim())}`, origin);
  if (key !== 'dear') url.searchParams.set('p', key);
  return url.toString();
};

/** Reads the guest from a personalised link; null on the plain invitation. */
export const guestFromUrl = (pathGuest: string | undefined, prefixParam: string | null) => {
  const name = pathGuest?.trim();
  if (!name) return null;
  const key = toPrefixKey(prefixParam) ?? 'dear';
  return { key, name, display: displayName(key, name) };
};

export const buildMessage = (key: PrefixKey, name: string, link: string) => `${greeting(key, name)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;

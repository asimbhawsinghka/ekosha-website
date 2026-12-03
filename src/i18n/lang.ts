/**
 * Site language helpers. English lives at the root; Hindi pages live under /hi/.
 * Hindi copy is a draft written from the app's reviewed Hindi terminology
 * (नॉमिनी, सह-स्वामी, साझा, नवीनीकरण) and should be reviewed by a Hindi speaker.
 */
export type Lang = 'en' | 'hi';

/** Returns the href for a homepage section or page in the given language. */
export function localHref(lang: Lang, path: string): string {
  return lang === 'hi' ? `/hi${path}` : path;
}

/** Picks the English or Hindi value of a bilingual pair. */
export function pick<T>(lang: Lang, en: T, hi: T): T {
  return lang === 'hi' ? hi : en;
}

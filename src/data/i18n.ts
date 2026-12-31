import type { Content, Locale } from './types';
import { en } from './en';
import { de } from './de';
import { site } from './site';

export const locales: Locale[] = ['en', 'de'];
export const content: Record<Locale, Content> = { en, de };

/** Paths are the same in both languages; German adds "/de" in front. */
export const localePath = (locale: Locale, path = '/') => (locale === 'en' ? path : `/${locale}${path}`);

export const localePaths = () =>
  locales.map((locale) => ({
    params: { locale: locale === 'en' ? undefined : locale },
    props: { locale },
  }));

/** Imprint and privacy: after launch a page is built only once it has no placeholders left. */
export const legalPaths = (page: 'imprint' | 'privacy') =>
  localePaths().filter(({ props }) => site.draft || !JSON.stringify(content[props.locale][page]).includes('[['));

/** Drops the [[ ]] markers where plain text is needed. */
export const plain = (text: string) => text.replace(/\[\[|\]\]/g, '');

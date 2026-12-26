import { createI18n, setLanguage } from 'shotbrush-core/i18n';
import { browser } from 'wxt/browser';
import { storage } from 'wxt/utils/storage';
import de from '../locales/de.json';
import en from '../locales/en.json';
import es from '../locales/es.json';
import fr from '../locales/fr.json';

export type Language = 'system' | 'fr' | 'en' | 'es' | 'de';

export const language = storage.defineItem<Language>('sync:language', { fallback: 'system' });

export const i18n = createI18n({ de, en, es, fr });

// The one the browser has picked among the languages of the extension, unless the user chose another.
export function languageCode(value: Language): string {
  return value === 'system' ? browser.i18n.getMessage('language') : value;
}

export async function loadLanguage(): Promise<void> {
  setLanguage(languageCode(await language.getValue()));
}

import { describe, expect, it } from 'vitest';
import de from './de.json';
import en from './en.json';
import es from './es.json';
import fr from './fr.json';
import siteDe from '../website/src/i18n/de.json';
import siteEn from '../website/src/i18n/en.json';
import siteEs from '../website/src/i18n/es.json';
import siteFr from '../website/src/i18n/fr.json';

function keys(texts: object): string[] {
  return Object.entries(texts).flatMap(([name, value]) =>
    typeof value === 'object' && value !== null
      ? keys(value).map((key) => `${name}.${key}`)
      : [name],
  );
}

describe('locales', () => {
  it.each([
    ['de', de],
    ['es', es],
    ['fr', fr],
  ])('has the same texts in English and in %s', (_language, texts) => {
    expect(keys(texts).sort()).toEqual(keys(en).sort());
  });

  it.each([
    ['de', siteDe],
    ['es', siteEs],
    ['fr', siteFr],
  ])('has the same texts on the website in English and in %s', (_language, texts) => {
    expect(keys(texts).sort()).toEqual(keys(siteEn).sort());
  });
});

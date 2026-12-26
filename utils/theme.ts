import type { Theme } from 'shotbrush-core/app';
import { storage } from 'wxt/utils/storage';

export const theme = storage.defineItem<Theme>('sync:theme', { fallback: 'light' });

export function applyTheme(value: Theme): void {
  if (value === 'system') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = value;
  }
}

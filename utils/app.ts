import type { App } from 'shotbrush-core/app';
import { i18n, loadLanguage } from './i18n';
import { panoplieUrl } from './support-links';
import { theme } from './theme';

// The colors of base.scss, for what ShotBrush draws in the page.
const colors = {
  light:
    '--text: #161a22; --background: #f5f2ec; --hover: #ebe6dc; --muted: #454a55; --border: #d9d2c4; --accent: #6e3f16; --error: #8f1a1a; --error-surface: #fbe9e7; --ring: #e6b882; color-scheme: light;',
  dark: '--text: #f1eee7; --background: #14161c; --hover: #262a35; --muted: #bfc2ca; --border: #353a47; --accent: #e6b882; --error: #ffb4ab; --error-surface: #3d1f1c; --ring: #6e3f16; color-scheme: dark;',
};

// The icons of Lucide "image-up" and "settings-2", drawn by hand in the page.
const icons = {
  image: [
    'M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21',
    'm14 19.5 3-3 3 3',
    'M17 22v-5.5',
    'M7 9a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  ],
  settings: [
    'M14 17H5',
    'M19 7h-9',
    'M14 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
    'M4 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  ],
};

// What ShotBrush gives to the engine it shares with Panoplie.
export const app: App = {
  loadLanguage,
  readLook: async () => ({ theme: await theme.getValue(), colors }),
  readMenuExtras: async () => ({
    credit: {
      url: panoplieUrl,
      text: i18n.t('menu.credit'),
      label: `${i18n.t('menu.credit')} ${i18n.t('credit.newTab')}`,
    },
    pages: [
      { path: '/editor.html', label: i18n.t('menu.openImage'), icon: icons.image },
      { path: '/options.html', label: i18n.t('menu.settings'), icon: icons.settings },
    ],
  }),
};

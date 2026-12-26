import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  imports: false,
  zip: {
    // Mozilla rebuilds the extension from this archive: it needs the Node version, not the personal files.
    includeSources: ['**/*', '.nvmrc'],
    excludeSources: ['CLAUDE.md', 'scripts/site-screenshots/**', 'store/**', 'website/**'],
  },
  manifest: ({ browser, manifestVersion }) => ({
    name: '__MSG_extName__',
    short_name: 'ShotBrush',
    description: '__MSG_extDescription__',
    default_locale: 'en',
    permissions: ['storage', 'activeTab', 'scripting'],
    // The paste button of the image editor asks for it on its first use.
    ...(browser !== 'firefox' && { optional_permissions: ['clipboardRead'] }),
    action: {
      default_title: 'ShotBrush',
      default_icon: { 16: 'toolbar/16.png', 32: 'toolbar/32.png', 48: 'toolbar/48.png' },
    },
    commands: {
      [manifestVersion === 2 ? '_execute_browser_action' : '_execute_action']: {
        suggested_key: { default: 'Alt+Shift+S' },
      },
      // No suggested keys: the user picks them, so that they never clash with a site or a program.
      'capture-visible': { description: '__MSG_commandVisible__' },
      'capture-zone': { description: '__MSG_commandZone__' },
      'capture-page': { description: '__MSG_commandPage__' },
    },
    ...(browser === 'firefox' && {
      browser_specific_settings: {
        gecko: {
          // Firefox refuses the storage API to an add-on without a fixed ID, even a temporary one.
          id: 'shotbrush@panoplie.app',
          strict_min_version: '128.0',
          data_collection_permissions: { required: ['none'] },
        },
      },
    }),
  }),
});

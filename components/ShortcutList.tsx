import { ExternalLink } from 'lucide-react';
import { ErrorText } from 'shotbrush-core/components/ErrorText';
import { Icon } from 'shotbrush-core/components/Icon';
import { i18n as captureI18n } from 'shotbrush-core/i18n';
import { errorMessage } from 'shotbrush-core/utils/error-message';
import { useEffect, useState } from 'react';
import { browser, type Browser } from 'wxt/browser';
import { i18n } from '@/utils/i18n';
import './shortcut-list.scss';

// Firefox 137 and later open their shortcut page themselves; it is missing from the Chrome-based types.
const firefoxCommands = browser.commands as { openShortcutSettings?: () => Promise<void> };

const shortcutPages: Partial<Record<string, string>> = {
  chrome: 'chrome://extensions/shortcuts',
  edge: 'edge://extensions/shortcuts',
};

const shortcutPage = shortcutPages[import.meta.env.BROWSER];

const canOpenShortcuts =
  shortcutPage !== undefined || firefoxCommands.openShortcutSettings !== undefined;

async function openShortcuts(): Promise<void> {
  if (shortcutPage !== undefined) {
    await browser.tabs.create({ url: shortcutPage });
  } else {
    await firefoxCommands.openShortcutSettings?.();
  }
}

function commandLabel(name: string | undefined): string {
  switch (name) {
    case 'capture-visible':
      return captureI18n.t('capture.modes.visible');
    case 'capture-zone':
      return captureI18n.t('capture.modes.zone');
    case 'capture-page':
      return captureI18n.t('capture.modes.page');
    default:
      return i18n.t('settings.shortcuts.menu');
  }
}

export function ShortcutList() {
  const [commands, setCommands] = useState<Browser.commands.Command[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function read(): void {
      browser.commands
        .getAll()
        .then(setCommands, (reason: unknown) =>
          setError(i18n.t('settings.shortcuts.readError', [errorMessage(reason)])),
        );
    }
    read();
    // The browser changes the shortcuts on a page of its own: they can be new when the user comes back.
    window.addEventListener('focus', read);
    return () => window.removeEventListener('focus', read);
  }, []);

  function open(): void {
    setError(null);
    openShortcuts().catch((reason: unknown) =>
      setError(i18n.t('settings.shortcuts.openError', [errorMessage(reason)])),
    );
  }

  return (
    <>
      <dl className="shortcut-list">
        {commands.map(({ name, shortcut }) => (
          <div key={name} className="shortcut-list__row">
            <dt>{commandLabel(name)}</dt>
            <dd className="shortcut-list__keys">
              {shortcut ? (
                <kbd className="shortcut-list__key">{shortcut}</kbd>
              ) : (
                i18n.t('settings.shortcuts.none')
              )}
            </dd>
          </div>
        ))}
      </dl>
      {canOpenShortcuts && (
        <button className="button" type="button" onClick={open}>
          {i18n.t('settings.shortcuts.change')}
          <Icon icon={ExternalLink} small />
          <span className="visually-hidden"> {i18n.t('credit.newTab')}</span>
        </button>
      )}
      {error !== null && <ErrorText>{error}</ErrorText>}
    </>
  );
}

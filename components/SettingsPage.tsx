import { ChevronDown } from 'lucide-react';
import type { Theme } from 'shotbrush-core/app';
import { ErrorText } from 'shotbrush-core/components/ErrorText';
import { FilterTabs } from 'shotbrush-core/components/FilterTabs';
import { Icon } from 'shotbrush-core/components/Icon';
import { appName } from 'shotbrush-core/i18n';
import { errorMessage } from 'shotbrush-core/utils/error-message';
import { useStoredValue } from 'shotbrush-core/utils/use-stored-value';
import { useEffect, useState } from 'react';
import { browser } from 'wxt/browser';
import { i18n, language, type Language } from '@/utils/i18n';
import { theme } from '@/utils/theme';
import { Credit } from './Credit';
import { Logo } from './Logo';
import { SupportLinks } from './SupportLinks';
import { ShortcutList } from './ShortcutList';
import './settings-page.scss';

// Each language keeps its own name, so it can be found whatever the current language.
const languages: { value: Language; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'Français' },
  { value: 'es', label: 'Español' },
  { value: 'de', label: 'Deutsch' },
];

export function SettingsPage() {
  const chosenLanguage = useStoredValue(language);
  const chosenTheme = useStoredValue(theme);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    document.title = `${i18n.t('settings.title')} - ${appName()}`;
  });

  function loadError(): string | null {
    if (chosenLanguage.error !== null) {
      return i18n.t('settings.language.loadError', [errorMessage(chosenLanguage.error)]);
    }
    return chosenTheme.error === null
      ? null
      : i18n.t('settings.theme.loadError', [errorMessage(chosenTheme.error)]);
  }
  const error = saveError ?? loadError();

  const themes: { id: Theme; label: string }[] = [
    { id: 'system', label: i18n.t('settings.theme.system') },
    { id: 'light', label: i18n.t('settings.theme.light') },
    { id: 'dark', label: i18n.t('settings.theme.dark') },
  ];

  return (
    <main className="settings-page">
      <h1 className="settings-page__title">
        <Logo />
        {i18n.t('settings.title')}
      </h1>
      {error !== null && <ErrorText>{error}</ErrorText>}

      {chosenLanguage.value !== null && (
        <section className="settings-page__section settings-page__section--row">
          <label className="settings-page__heading" htmlFor="language">
            {i18n.t('settings.language.legend')}
          </label>
          <span className="settings-page__field">
            <select
              id="language"
              className="settings-page__select"
              value={chosenLanguage.value}
              onChange={(event) => {
                setSaveError(null);
                language
                  .setValue(event.target.value as Language)
                  .catch((reason: unknown) =>
                    setSaveError(i18n.t('settings.language.error', [errorMessage(reason)])),
                  );
              }}
            >
              <option value="system">{i18n.t('settings.language.system')}</option>
              {languages.map(({ value, label }) => (
                <option key={value} value={value} lang={value}>
                  {label}
                </option>
              ))}
            </select>
            <span className="settings-page__arrow">
              <Icon icon={ChevronDown} small />
            </span>
          </span>
        </section>
      )}

      {chosenTheme.value !== null && (
        <section className="settings-page__section">
          <h2 className="settings-page__heading">{i18n.t('settings.theme.legend')}</h2>
          <FilterTabs
            name="theme"
            legend={i18n.t('settings.theme.legend')}
            options={themes}
            value={chosenTheme.value}
            onChange={(value) => {
              setSaveError(null);
              theme
                .setValue(value)
                .catch((reason: unknown) =>
                  setSaveError(i18n.t('settings.theme.error', [errorMessage(reason)])),
                );
            }}
          />
        </section>
      )}

      <section className="settings-page__section">
        <h2 className="settings-page__heading">{i18n.t('settings.shortcuts.title')}</h2>
        <ShortcutList />
      </section>

      <section className="settings-page__about">
        <h2 className="settings-page__heading">{i18n.t('settings.about')}</h2>
        <SupportLinks />
        <Credit />
        <p className="settings-page__note">{i18n.t('settings.privacy')}</p>
        <p className="settings-page__note">
          {i18n.t('settings.version', [browser.runtime.getManifest().version])}
        </p>
      </section>
    </main>
  );
}

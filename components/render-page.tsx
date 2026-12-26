import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
// First, so that the class of a screen can adjust a shared button.
import 'shotbrush-core/styles/button.scss';
import { TooltipProvider } from 'shotbrush-core/components/Tooltip';
import { setLanguage } from 'shotbrush-core/i18n';
import { language, languageCode, type Language } from '@/utils/i18n';
import { applyTheme, theme } from '@/utils/theme';
import './base.scss';

function reportError(error: unknown): void {
  console.error('ShotBrush:', error);
}

// With follow, a new language draws the page again: never for the editor, which would lose its image.
export function renderPage(getPage: () => ReactNode, { follow }: { follow: boolean }): void {
  const container = document.getElementById('root');
  if (!container) {
    throw new Error('ShotBrush: the #root element is missing.');
  }
  const root = createRoot(container);

  function render(value: Language): void {
    const code = languageCode(value);
    setLanguage(code);
    document.documentElement.lang = code;
    root.render(
      <StrictMode>
        <TooltipProvider delayDuration={300}>{getPage()}</TooltipProvider>
      </StrictMode>,
    );
  }

  theme.getValue().then(applyTheme, reportError);
  theme.watch(applyTheme);

  language.getValue().then(render, (error: unknown) => {
    reportError(error);
    render('system');
  });
  if (follow) {
    language.watch(render);
  }
}

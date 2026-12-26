import { preferredLanguage, savedLanguage } from './language';

const address = new URL(window.location.href);
const comesFromSite = document.referrer.startsWith(`${address.origin}/`);

function pathOf(link: HTMLLinkElement): string {
  return new URL(link.href).pathname;
}

function translatedPath(): string | undefined {
  const defaultPage = document.querySelector<HTMLLinkElement>('link[hreflang="x-default"]');
  if (!defaultPage || pathOf(defaultPage) !== address.pathname || comesFromSite) {
    return undefined;
  }
  const links = [
    ...document.querySelectorAll<HTMLLinkElement>('link[hreflang]:not([hreflang="x-default"])'),
  ];
  const saved = savedLanguage();
  const language = preferredLanguage(
    saved === null ? navigator.languages : [saved],
    links.map((link) => link.hreflang),
  );
  const link = links.find((other) => other.hreflang === language);
  return link && pathOf(link) !== address.pathname ? pathOf(link) : undefined;
}

const tags = [...address.searchParams.keys()].filter((name) => name.startsWith('utm_'));
tags.forEach((name) => address.searchParams.delete(name));

const translation = translatedPath();
if (translation) {
  address.pathname = translation;
  window.location.replace(address);
} else if (tags.length > 0) {
  window.history.replaceState(window.history.state, '', address);
}

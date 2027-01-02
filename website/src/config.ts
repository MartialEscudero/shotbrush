export const repositoryUrl = 'https://github.com/MartialEscudero/shotbrush';
export const issuesUrl = `${repositoryUrl}/issues`;
export const licenseUrl = 'https://www.mozilla.org/MPL/2.0/';
export const authorUrl = 'https://martialescudero.com/';
export const authorFromFooterUrl = `${authorUrl}?utm_source=shotbrush&utm_medium=website&utm_campaign=footer`;
export const panoplieUrl =
  'https://panoplie.app/?utm_source=shotbrush&utm_medium=website&utm_campaign=home';
export const panoplieFromBrandUrl =
  'https://panoplie.app/?utm_source=shotbrush&utm_medium=website&utm_campaign=logo';

export const textLinks: Record<string, string> = {
  email: 'mailto:contact@panoplie.app',
  author: `${authorUrl}?utm_source=shotbrush&utm_medium=website&utm_campaign=legal`,
  license: licenseUrl,
  source: repositoryUrl,
  core: 'https://github.com/MartialEscudero/shotbrush-core',
  'v1.0.1': `${repositoryUrl}/releases/tag/v1.0.1`,
  'v1.0.0': `${repositoryUrl}/releases/tag/v1.0.0`,
  githubPrivacy:
    'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  cnil: 'https://www.cnil.fr/fr/plaintes',
  authorities: 'https://www.edpb.europa.eu/about-edpb/about-edpb/members_en',
};

export interface Store {
  name: string;
  logo: string;
  url: string | null;
  reviewUrl?: string;
}

// A store without an address is shown as "soon", with no link.
export const stores: Store[] = [
  {
    name: 'Chrome',
    logo: '/logos/chrome.svg',
    url: 'https://chromewebstore.google.com/detail/shotbrush/cfhafpmgaiegpkonmmfhkecmkogficip',
    reviewUrl: 'https://chromewebstore.google.com/detail/cfhafpmgaiegpkonmmfhkecmkogficip/reviews',
  },
  {
    name: 'Firefox',
    logo: '/logos/firefox.svg',
    url: 'https://addons.mozilla.org/firefox/addon/shotbrush/',
    reviewUrl: 'https://addons.mozilla.org/firefox/addon/shotbrush/reviews/',
  },
  {
    name: 'Edge',
    logo: '/logos/edge.svg',
    url: 'https://microsoftedge.microsoft.com/addons/detail/aiidgiiandlajdjfbbeopfidohkkapoa',
    reviewUrl: 'https://microsoftedge.microsoft.com/addons/detail/aiidgiiandlajdjfbbeopfidohkkapoa',
  },
];

export const analytics = {
  script: 'https://stats.lab.martialescudero.com/script.js',
  websiteId: '26823ca7-bd04-4d90-b33a-340868bd4590',
  domains: 'shotbrush.panoplie.app',
  beforeSend: 'shotbrushBeforeSend',
};

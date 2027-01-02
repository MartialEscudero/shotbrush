// A store without an address (null) has its rating button disabled.
const storeReviewUrls: Record<string, string | null> = {
  chrome: 'https://chromewebstore.google.com/detail/cfhafpmgaiegpkonmmfhkecmkogficip/reviews',
  edge: 'https://microsoftedge.microsoft.com/addons/detail/aiidgiiandlajdjfbbeopfidohkkapoa',
  firefox: 'https://addons.mozilla.org/firefox/addon/shotbrush/reviews/',
};

export const storeReviewUrl = storeReviewUrls[import.meta.env.BROWSER] ?? null;

export const contributeUrl = 'https://github.com/MartialEscudero/shotbrush';

export const issueReportUrl = `${contributeUrl}/issues`;

export const panoplieUrl =
  'https://panoplie.app/?utm_source=shotbrush&utm_medium=extension&utm_campaign=credit';

export const authorUrl =
  'https://martialescudero.com/?utm_source=shotbrush&utm_medium=extension&utm_campaign=credit';

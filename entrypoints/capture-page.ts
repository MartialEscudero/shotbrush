import { capturePage } from 'shotbrush-core/capture/page';
import { defineUnlistedScript } from 'wxt/utils/define-unlisted-script';
import { loaderLogo } from '@/utils/loader-logo';

export default defineUnlistedScript(() => {
  capturePage({ logo: loaderLogo }).catch((error: unknown) => console.error('ShotBrush:', error));
});

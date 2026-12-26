import type { LoaderLogo } from 'shotbrush-core/capture/loader';
import { camera, lens, lensWidth, logoColors, logoViewBox } from './logo';

const styles = `
.logo {
  background: ${logoColors.ink};
}
.camera {
  fill: ${logoColors.paper};
}
.lens {
  fill: ${logoColors.wood};
  stroke: ${logoColors.ink};
  stroke-width: ${lensWidth}px;
}
@media (prefers-reduced-motion: no-preference) {
  .lens {
    transform-origin: ${lens.cx}px ${lens.cy}px;
    animation: focus 1.6s ease-in-out infinite;
  }
}
@keyframes focus {
  50% {
    transform: scale(0.78);
  }
}
`;

function shape(name: string, attributes: Record<string, string | number>): SVGElement {
  const element = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [attribute, value] of Object.entries(attributes)) {
    element.setAttribute(attribute, String(value));
  }
  return element;
}

function draw(): SVGElement {
  const logo = shape('svg', { viewBox: logoViewBox });
  logo.append(
    shape('path', { class: 'camera', d: camera }),
    shape('circle', { class: 'lens', ...lens }),
  );
  return logo;
}

// The logo of Loader.tsx, for the capture in the page: React does not run there.
export const loaderLogo: LoaderLogo = { draw, styles };

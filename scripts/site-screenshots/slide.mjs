import { readFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const file = (path) => readFileSync(new URL(path, root), 'base64');

const font = `data:font/woff2;base64,${file('assets/fonts/figtree.woff2')}`;
const logo = `data:image/svg+xml;base64,${file('brand/shotbrush-icon-full.svg')}`;

export const windowSize = { width: 1140, height: 566 };

const tones = {
  paper: { background: '#f5f2ec', tile: '#ece6da' },
  wood: { background: '#f5e9da', tile: '#eedcc5' },
  green: { background: '#e0f0e8', tile: '#cde5d9' },
  blue: { background: '#e5e9f5', tile: '#d4dbef' },
  ink: { background: '#1f2430', tile: '#2a3040', text: '#f5f2ec', maker: '#e6b882' },
};
const litTiles = { '1,2': '#f5d9b8', '3,4': '#d5dbf2', '17,4': '#f5d9b8', '18,1': '#cde5d9' };

const styles = `
  @font-face { font-family: Figtree; src: url(${font}); font-weight: 300 900; }
  * { box-sizing: border-box; }
  body { position: relative; width: 1280px; height: 800px; margin: 0; overflow: hidden; font-family: Figtree; }
  .mosaic { position: absolute; inset: 0; mask-image: radial-gradient(ellipse 640px 190px at 50% 100px, transparent 72%, #000); }
  .mosaic__tile { position: absolute; width: 56px; height: 56px; border-radius: 12px; opacity: .75; }
  .header { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; height: 190px; }
  .brand { display: flex; align-items: center; gap: 12px; font-size: 27px; font-weight: 700; }
  .brand__logo { width: 46px; height: 46px; }
  .brand__maker { color: var(--maker); font-size: 21px; font-weight: 500; }
  .title { margin: 0; font-size: 50px; font-weight: 750; line-height: 1.1; letter-spacing: -.03em; white-space: nowrap; }
  .window { position: absolute; top: 190px; left: 70px; width: ${windowSize.width}px; height: 700px; overflow: hidden; border-radius: 18px; background: #fff; box-shadow: 0 0 0 1px rgb(79 44 14 / 14%), 0 24px 60px -12px rgb(40 28 14 / 32%); }
  .window__bar { position: relative; height: 44px; background: #e6e0d4; }
  .window__button { position: absolute; top: 15px; width: 14px; height: 14px; border-radius: 50%; }
  .window__address { position: absolute; top: 9px; left: 110px; width: 560px; height: 26px; padding: 9px 18px; border-radius: 13px; background: #fff; }
  .window__url { display: block; width: 130px; height: 8px; border-radius: 4px; background: #c9c0af; }
  .window__page { display: block; width: ${windowSize.width}px; }
`;

function mosaic(color, lit) {
  const tiles = [];
  for (let x = 0; x < 21; x += 1) {
    for (let y = 0; y < 13; y += 1) {
      const background = lit[`${x},${y}`] ?? color;
      tiles.push(
        `<i class="mosaic__tile" style="top: ${y * 64 - 28}px; left: ${x * 64 - 28}px; background: ${background}"></i>`,
      );
    }
  }
  return `<div class="mosaic">${tiles.join('')}</div>`;
}

// One image of the store listings: a title over a window of the browser.
export function slide({ title, maker, tone, shot }) {
  const { background, tile, text = '#161a22', maker: makerColor = '#6e3f16' } = tones[tone];
  return `<!doctype html>
<meta charset="utf-8" />
<style>${styles}</style>
<body style="--maker: ${makerColor}; background: ${background}; color: ${text}">
  ${mosaic(tile, tone === 'paper' ? litTiles : {})}
  <div class="header">
    <div class="brand">
      <img class="brand__logo" src="${logo}" />ShotBrush<span class="brand__maker">${maker}</span>
    </div>
    <h1 class="title">${title}</h1>
  </div>
  <div class="window">
    <div class="window__bar">
      <span class="window__button" style="left: 22px; background: #d98a7e"></span>
      <span class="window__button" style="left: 46px; background: #dfbd6f"></span>
      <span class="window__button" style="left: 70px; background: #8fb88a"></span>
      <span class="window__address"><span class="window__url"></span></span>
    </div>
    <img class="window__page" src="data:image/png;base64,${shot.toString('base64')}" />
  </div>
</body>`;
}

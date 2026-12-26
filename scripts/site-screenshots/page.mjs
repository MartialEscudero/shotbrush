export const pageUrl = 'https://cimes.example/';

export const texts = {
  en: {
    titles: [
      'Capture the full page, then edit the image',
      'The full page, the visible part or one area',
      'Blur what must stay private',
      'Export as PNG, JPEG, WebP or PDF',
      'In dark mode too',
    ],
    nav: ['Trails', 'Huts', 'Contact'],
    heading: 'Find your next mountain hike',
    intro: 'Detailed trails, open huts, elevation and weather, all in one place.',
    button: 'See the trails',
    section: 'Popular trails',
    cards: [
      ['The lake loop', 'An easy loop, 6 km'],
      ['The blue ridge', 'One day, 14 km'],
      ['The mountain pass hut', 'Two days, 23 km'],
    ],
    guide: 'Your guide',
    phone: '+44 1632 960 123',
    note: 'Make it bigger',
  },
  fr: {
    titles: [
      "Capturez toute la page, puis retouchez l'image",
      'La page entière, la partie visible ou une zone',
      'Floutez ce qui doit rester privé',
      'Exportez en PNG, JPEG, WebP ou PDF',
      'Aussi en mode sombre',
    ],
    nav: ['Itinéraires', 'Refuges', 'Contact'],
    heading: 'Trouvez votre prochaine randonnée',
    intro: 'Itinéraires détaillés, refuges ouverts, dénivelé et météo, au même endroit.',
    button: 'Voir les itinéraires',
    section: 'Les itinéraires du moment',
    cards: [
      ['Le tour du lac', 'Une boucle facile, 6 km'],
      ['La crête bleue', 'Une journée, 14 km'],
      ['Le refuge du col', 'Deux jours, 23 km'],
    ],
    guide: 'Votre guide',
    phone: '01 99 00 12 34',
    note: 'À agrandir',
  },
  es: {
    titles: [
      'Captura la página entera y edita la imagen',
      'La página entera, la parte visible o una zona',
      'Desenfoca lo que debe seguir siendo privado',
      'Exporta en PNG, JPEG, WebP o PDF',
      'También en modo oscuro',
    ],
    nav: ['Senderos', 'Refugios', 'Contacto'],
    heading: 'Encuentra tu próxima ruta de montaña',
    intro: 'Senderos detallados, refugios abiertos, desnivel y tiempo, en un mismo sitio.',
    button: 'Ver los senderos',
    section: 'Rutas del momento',
    cards: [
      ['La vuelta al lago', 'Un recorrido fácil, 6 km'],
      ['La cresta azul', 'Un día, 14 km'],
      ['El refugio del puerto', 'Dos días, 23 km'],
    ],
    guide: 'Tu guía',
    phone: '900 000 123',
    note: 'Más grande',
  },
  de: {
    titles: [
      'Ganze Seite aufnehmen, dann das Bild bearbeiten',
      'Ganze Seite, sichtbarer Teil oder ein Bereich',
      'Unkenntlich machen, was privat bleiben soll',
      'Als PNG, JPEG, WebP oder PDF exportieren',
      'Auch im dunklen Modus',
    ],
    nav: ['Routen', 'Hütten', 'Kontakt'],
    heading: 'Finde deine nächste Bergwanderung',
    intro: 'Genaue Routen, offene Hütten, Höhenmeter und Wetter an einem Ort.',
    button: 'Routen ansehen',
    section: 'Beliebte Routen',
    cards: [
      ['Rund um den See', 'Eine leichte Runde, 6 km'],
      ['Der blaue Grat', 'Ein Tag, 14 km'],
      ['Die Hütte am Pass', 'Zwei Tage, 23 km'],
    ],
    guide: 'Dein Guide',
    phone: '030 23125 123',
    note: 'Bitte größer',
  },
};

const skies = [
  ['#e3b27c', '#f5e3c8', '#8a5526', '#4f2c0e'],
  ['#9cc7b4', '#e2f1ea', '#2f6b56', '#173f31'],
  ['#b9c3e6', '#eceffa', '#4a5a94', '#26305a'],
];

function landscape(index, className) {
  const [top, bottom, far, near] = skies[index];
  return `<svg class="${className}" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="sky${index}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <path d="M0 0h400v240H0z" fill="url(#sky${index})"/>
    <circle cx="${300 - index * 90}" cy="62" r="24" fill="#fff" opacity=".75"/>
    <path d="M0 190 70 110l54 52 78-98 74 84 48-44 76 80v56H0z" fill="${far}" opacity=".75"/>
    <path d="M0 220l90-62 70 40 92-66 148 84v24H0z" fill="${near}"/>
  </svg>`;
}

const styles = `
  * { box-sizing: border-box; margin: 0; }
  body { background: #fff; color: #1f2430; font: 17px/1.5 Figtree, system-ui; }
  header { position: sticky; top: 0; display: flex; align-items: center; gap: 32px; padding: 20px 72px; background: #fff; border-bottom: 1px solid #e7e2d8; font-weight: 600; }
  .name { margin-right: auto; font-size: 23px; font-weight: 800; }
  .hero { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; padding: 56px 72px 72px; }
  h1 { font-size: 52px; line-height: 1.08; letter-spacing: -.03em; }
  .intro { margin: 20px 0 28px; color: #454a55; font-size: 20px; }
  .button { display: inline-block; padding: 13px 26px; border-radius: 12px; background: #2f6b56; color: #fff; font-weight: 700; }
  .photo { display: block; width: 100%; height: 340px; border-radius: 22px; }
  .trails { padding: 0 72px 72px; }
  h2 { margin-bottom: 24px; font-size: 32px; letter-spacing: -.02em; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
  .card { width: 100%; height: 210px; border-radius: 18px; }
  h3 { margin-top: 16px; font-size: 20px; }
  .muted { color: #5b606c; }
  .guide { display: flex; align-items: center; gap: 28px; margin: 0 72px 72px; padding: 32px; border-radius: 22px; background: #f4f1ea; }
  .face { display: grid; place-items: center; width: 84px; height: 84px; border-radius: 50%; background: #b7793f; color: #fff; font-size: 28px; font-weight: 700; }
  .guide h2 { margin: 0; font-size: 24px; }
  .contact { margin-left: auto; font-size: 20px; font-weight: 600; text-align: right; }
`;

export function samplePage(language) {
  const text = texts[language];
  const cards = text.cards.map(
    ([name, detail], index) =>
      `<article>${landscape(index, 'card')}<h3>${name}</h3><p class="muted">${detail}</p></article>`,
  );
  return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><title>Cimes</title><link rel="icon" href="data:,"><style>@font-face { font-family: Figtree; src: url(/figtree.woff2); font-weight: 300 900; }${styles}</style></head><body>
    <header><span class="name">Cimes</span>${text.nav.map((name) => `<span>${name}</span>`).join('')}</header>
    <section class="hero"><div><h1>${text.heading}</h1><p class="intro">${text.intro}</p><span class="button">${text.button}</span></div>${landscape(0, 'photo')}</section>
    <section class="trails"><h2>${text.section}</h2><div class="cards">${cards.join('')}</div></section>
    <section class="guide"><span class="face">JD</span><div><h2>John Doe</h2><p class="muted">${text.guide}</p></div><p class="contact">john.doe@cimes.example<br>${text.phone}</p></section>
  </body></html>`;
}

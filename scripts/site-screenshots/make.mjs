import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as wait } from 'node:timers/promises';
import { Chrome, Tab } from './chrome.mjs';
import { pageUrl, samplePage, texts } from './page.mjs';
import { slide, windowSize } from './slide.mjs';

const root = new URL('../../', import.meta.url);
const font = await readFile(new URL('assets/fonts/figtree.woff2', root));
const size = { width: 1280, height: 800 };

async function openPage(chrome, language) {
  const page = await chrome.open();
  // The site does not exist: its page is answered here, without any network.
  chrome.onMessage(({ method, params, sessionId }) => {
    if (method === 'Fetch.requestPaused' && sessionId === page.sessionId) {
      const isFont = params.request.url.endsWith('.woff2');
      void page.send('Fetch.fulfillRequest', {
        requestId: params.requestId,
        responseCode: 200,
        responseHeaders: [
          { name: 'content-type', value: isFont ? 'font/woff2' : 'text/html; charset=utf-8' },
        ],
        body: (isFont ? font : Buffer.from(samplePage(language))).toString('base64'),
      });
    }
  });
  await page.send('Fetch.enable', { patterns: [{ urlPattern: `${pageUrl}*` }] });
  await page.resize(size.width, size.height);
  await page.send('Page.navigate', { url: pageUrl });
  await page.waitFor('.guide');
  await page.run(() => document.fonts.ready.then(() => undefined));
  return page;
}

async function openMenu(chrome, extensionId) {
  const { targetInfos } = await chrome.send('Target.getTargets', { filter: [{ type: 'tab' }] });
  const { targetId } = targetInfos.find(({ url }) => url.startsWith(pageUrl));
  await chrome.send('Extensions.triggerAction', { id: extensionId, targetId });
  await wait(700);
}

async function press(tab, key, times = 1) {
  const codes = { Tab: 9, Enter: 13, Escape: 27 };
  for (let count = 0; count < times; count += 1) {
    const event = { key, code: key, windowsVirtualKeyCode: codes[key] };
    const text = key === 'Enter' ? { text: '\r' } : {};
    await tab.send('Input.dispatchKeyEvent', { type: 'keyDown', ...event, ...text });
    await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', ...event });
    await wait(60);
  }
}

async function capturedImage(chrome) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const { targetInfos } = await chrome.send('Target.getTargets');
    const target = targetInfos.find(({ url }) => url.includes('/editor.html?id='));
    if (target !== undefined) {
      const { targetId } = target;
      const { sessionId } = await chrome.send('Target.attachToTarget', { targetId, flatten: true });
      const editor = new Tab(chrome, targetId, sessionId);
      await editor.resize(size.width, size.height);
      await editor.activate();
      await editor.waitFor('.editor-stage__shapes');
      await editor.settle();
      return editor;
    }
    await wait(100);
  }
  throw new Error('The editor did not open.');
}

function boxOf(tab, selector) {
  return tab.run((value) => {
    const { x, y, width, height } = document.querySelector(value).getBoundingClientRect();
    return { x, y: y + scrollY, width, height };
  }, selector);
}

async function annotate(editor, boxes, note) {
  const stage = await editor.run(() => {
    const { x, y, width } = document.querySelector('.editor-stage__shapes').getBoundingClientRect();
    return { x, y, width };
  });
  const scale = stage.width / size.width;
  const at = (x, y) => ({ x: stage.x + x * scale, y: stage.y + y * scale });
  const choose = async (tool) => {
    await editor.run((value) => {
      document.querySelector(`[name=editor-tool][value=${value}]`).click();
    }, tool);
    await wait(150);
  };
  const drag = async (from, to) => {
    await editor.mouse('Pressed', from);
    await editor.mouse('Moved', { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 });
    await editor.mouse('Moved', to);
    await editor.mouse('Released', to);
    await wait(150);
  };
  const { photo, button, heading, contact } = boxes;

  await choose('rect');
  await drag(
    at(photo.x - 14, photo.y - 14),
    at(photo.x + photo.width + 14, photo.y + photo.height + 14),
  );
  await choose('arrow');
  await drag(
    at(button.x + button.width + 130, button.y + 62),
    at(button.x + button.width + 14, button.y + 28),
  );
  await choose('text');
  await editor.click(at(button.x + button.width + 96, button.y + 66));
  await wait(200);
  await editor.send('Input.insertText', { text: note });
  await press(editor, 'Escape');
  await choose('step');
  await editor.click(at(heading.x - 26, heading.y + 30));
  await editor.click(at(photo.x - 14, photo.y - 14));
  await choose('blur');
  await drag(
    at(contact.x - 8, contact.y - 6),
    at(contact.x + contact.width + 8, contact.y + contact.height + 6),
  );
  await choose('arrow');
  await editor.run(() => document.activeElement.blur());
  await editor.mouse('Moved', { x: 2, y: 2 });
  await editor.settle();
}

// The whole screen, then the part that small screens show.
async function save(tab, folder, name, corner) {
  const options = { format: 'webp', quality: 82 };
  const clip = { ...corner, width: 720, height: 760, scale: 1 };
  const full = await tab.send('Page.captureScreenshot', options);
  const small = await tab.send('Page.captureScreenshot', { ...options, clip });
  await writeFile(new URL(`${name}.webp`, folder), Buffer.from(full.data, 'base64'));
  await writeFile(new URL(`${name}-small.webp`, folder), Buffer.from(small.data, 'base64'));
}

// The image shown when a page of the website is shared.
async function share(chrome, extensionId, folder, language) {
  const [logo, editor, website] = await Promise.all([
    readFile(new URL('brand/shotbrush-icon-full.svg', root), 'base64'),
    readFile(new URL('editor.webp', folder), 'base64'),
    readFile(new URL(`website/src/i18n/${language}.json`, root), 'utf8'),
  ]);
  const { home, common } = JSON.parse(website);
  const canvas = await chrome.open(`chrome-extension://${extensionId}/options.html`);
  await canvas.resize(1200, 630, 1);
  await canvas.waitFor('select');
  await canvas.run(
    async (text) => {
      document.body.innerHTML = `
        <div style="position: fixed; inset: 0; overflow: hidden; background: #f5f2ec; color: #161a22; font-family: Figtree">
          <div style="position: absolute; top: 48px; left: 64px; display: flex; align-items: center; gap: 14px; font-size: 32px; font-weight: 700">
            <img src="data:image/svg+xml;base64,${text.logo}" width="68" height="68" alt="">ShotBrush
            <span style="color: #6e3f16; font-size: 24px; font-weight: 500">${text.maker}</span>
          </div>
          <p style="position: absolute; top: 132px; left: 64px; width: 1000px; margin: 0; font-size: 50px; font-weight: 700; line-height: 1.1; letter-spacing: -0.03em">${text.heading}</p>
          <img src="data:image/webp;base64,${text.editor}" width="1072" alt="" style="position: absolute; top: 268px; left: 64px; border: 1px solid #d9d2c4; border-radius: 16px; box-shadow: 0 24px 60px rgb(79 44 14 / 22%)">
        </div>`;
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => image.decode()));
    },
    { logo, editor, heading: home.heading, maker: common.maker },
  );
  await writeFile(new URL(`website/public/og/${language}.png`, root), await canvas.screenshot());
}

// The same screen in the shape of the window of a store image.
async function storeShot(tab, height, prepare = () => undefined) {
  await tab.resize(windowSize.width, height);
  await tab.settle();
  await prepare();
  await tab.settle();
  const shot = await tab.screenshot();
  await tab.resize(size.width, size.height);
  await tab.settle();
  return shot;
}

async function chooseTool(editor, tool) {
  await editor.run((value) => {
    document.querySelector(`[name=editor-tool][value=${value}]`).click();
    document.activeElement.blur();
  }, tool);
  await editor.settle();
}

async function showBlur(editor) {
  await chooseTool(editor, 'blur');
  await editor.run(() => document.querySelectorAll('.editor__zoom-choice')[1].click());
  await editor.settle();
  // One step under the full size, for the whole width of the page.
  await editor.run(() => document.querySelector('.editor__zoom').previousElementSibling.click());
  await editor.settle();
  await editor.run(() => document.querySelector('.editor__frame').scrollTo(0, 5000));
}

async function setTheme(settings, editor, theme) {
  await settings.run((value) => globalThis.chrome.storage.sync.set({ theme: value }), theme);
  await editor.waitFor(`html[data-theme=${theme}]`);
}

async function drawSlides(chrome, language, slides) {
  const folder = new URL(`store/screenshots/${language}/`, root);
  await mkdir(folder, { recursive: true });
  const { menu } = JSON.parse(await readFile(new URL(`locales/${language}.json`, root), 'utf8'));
  const canvas = await chrome.open();
  await canvas.resize(1280, 800, 1);
  for (const [index, { name, tone, shot }] of slides.entries()) {
    const title = texts[language].titles[index];
    await canvas.run(
      async (html) => {
        document.open();
        document.write(html);
        document.close();
        await document.fonts.ready;
        await Promise.all([...document.images].map((image) => image.decode()));
      },
      slide({ title, maker: menu.credit, tone, shot }),
    );
    await wait(200);
    await writeFile(new URL(`${index + 1}-${name}.png`, folder), await canvas.screenshot());
  }
}

async function make(language) {
  const profile = await mkdtemp(join(tmpdir(), 'shotbrush-images-'));
  const folder = new URL(`website/public/images/${language}/`, root);
  await mkdir(folder, { recursive: true });
  const chrome = new Chrome(profile);
  try {
    const extensionId = await chrome.loadExtension(
      fileURLToPath(new URL('.output/chrome-mv3', root)),
    );
    const settings = await chrome.open(`chrome-extension://${extensionId}/options.html`);
    await settings.waitFor('select');
    await settings.run(
      (value) => globalThis.chrome.storage.sync.set({ language: value }),
      language,
    );

    const page = await openPage(chrome, language);
    await page.activate();
    await openMenu(chrome, extensionId);
    await save(page, folder, 'menu', { x: 62, y: 40 });
    const menu = await storeShot(page, windowSize.height);
    const boxes = {
      photo: await boxOf(page, '.photo'),
      button: await boxOf(page, '.button'),
      heading: await boxOf(page, 'h1'),
      contact: await boxOf(page, '.contact'),
    };
    // From the visible page to the full one.
    await press(page, 'Tab', 2);
    await press(page, 'Enter');

    const editor = await capturedImage(chrome);
    await annotate(editor, boxes, texts[language].note);
    await save(editor, folder, 'editor', { x: 0, y: 0 });
    const annotated = await storeShot(editor, 800);
    await setTheme(settings, editor, 'dark');
    const dark = await storeShot(editor, 800);
    await setTheme(settings, editor, 'light');
    const blurred = await storeShot(editor, windowSize.height, () => showBlur(editor));
    await editor.run(() => document.querySelector('.editor__zoom-choice').click());
    await editor.settle();

    await chooseTool(editor, 'backdrop');
    await editor.run(() => document.querySelectorAll('[name=backdrop-margin]')[2].click());
    await editor.settle();
    await editor.run(() => document.querySelector('.export-actions__toggle').click());
    await editor.settle();
    await editor.run(() => document.activeElement.blur());
    await save(editor, folder, 'export', { x: 560, y: 0 });
    const exported = await storeShot(editor, 800);
    await share(chrome, extensionId, folder, language);
    await drawSlides(chrome, language, [
      { name: 'editor', tone: 'paper', shot: annotated },
      { name: 'capture', tone: 'green', shot: menu },
      { name: 'blur', tone: 'wood', shot: blurred },
      { name: 'export', tone: 'blue', shot: exported },
      { name: 'dark', tone: 'ink', shot: dark },
    ]);
  } finally {
    await chrome.close();
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

const results = await Promise.allSettled(Object.keys(texts).map(make));
for (const [index, { reason }] of results.entries()) {
  if (reason !== undefined) {
    console.error(`${Object.keys(texts)[index]}:`, reason);
    process.exitCode = 1;
  }
}

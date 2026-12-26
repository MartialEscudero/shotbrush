<h1 align="center">
  <img src="brand/shotbrush-icon-full.svg" alt="" width="96" /><br />
  ShotBrush
</h1>

<p align="center">
  Full page screenshots and an image editor, in one browser extension.
</p>

<p align="center">
  <a href="https://shotbrush.panoplie.app">shotbrush.panoplie.app</a> by <a href="https://martialescudero.com/?utm_source=shotbrush&utm_medium=readme">Martial Escudero</a>, the author of <a href="https://panoplie.app/?utm_source=shotbrush&utm_medium=readme">Panoplie</a>
</p>

Click the icon or press Alt+Shift+S, choose what to capture, then edit the image and export it.

<p align="center">
  <img src="website/public/images/en/editor.webp" alt="The editor of ShotBrush, with a full page annotated: a frame, an arrow, a text, two numbered steps and blurred contact details." width="800" />
</p>

**ShotBrush is free and open source, and your help is welcome.** Fix a translation, improve the editor or suggest an idea: see [how to contribute](#contributing).

ShotBrush works in Chrome, Edge and Firefox: see [how to install it](#installing).

## Features

- **Capture**: the visible page, an area or the full page, with an optional countdown.
- **Annotate**: arrow, rectangle, ellipse, freehand, highlighter, text, numbered steps, magnifier and blur.
- **Frame**: crop the image, or add a colored margin and a shadow around it.
- **Export**: PNG, JPEG, WebP or PDF, in full size or smaller, or copy the image.
- **Your own images**: open, drop or paste an image to edit it.

ShotBrush has a light and a dark mode, in English, French, Spanish and German.

## Privacy

- No analytics, no tracking, no account, no network request. Your screenshots never leave your browser.
- ShotBrush sees a page only when you ask it to capture it.
- Screenshots are never stored: they are gone once the tab of the editor is closed.
- Links to our websites carry a fixed tag that says they come from ShotBrush, and nothing about you or the page.

| Permission                               | Why                                                                        |
| ---------------------------------------- | -------------------------------------------------------------------------- |
| `activeTab`, `scripting`                 | Show the menu in the page and capture it, only after a click or a shortcut |
| `storage`                                | Keep the language, the theme, the format and the quality of the export     |
| `clipboardRead` (Chrome, Edge, optional) | Paste an image with the button of the editor, asked on its first use       |

## Installing

ShotBrush is on its way to the browser stores. [shotbrush.panoplie.app](https://shotbrush.panoplie.app) links to each of them as soon as it is available there.

You can also do without the stores. Download the package of your browser from the [releases](https://github.com/MartialEscudero/shotbrush/releases), then:

- **Chrome or Edge**: unzip it, open `chrome://extensions` or `edge://extensions`, turn on Developer mode, choose "Load unpacked" and pick the unzipped folder. Repeat this for each new version.
- **Firefox**: open `about:debugging#/runtime/this-firefox`, choose "Load Temporary Add-on" and pick the package. Firefox removes it when it closes.

### From the source code

You need [Node.js](https://nodejs.org), in the version given by `.nvmrc`. From a copy of this repository:

```bash
npm install
npm run build            # Chrome
npm run build:edge       # Edge
npm run build:firefox    # Firefox
```

Then load `.output/chrome-mv3`, `.output/edge-mv3` or, in Firefox, the `manifest.json` of `.output/firefox-mv2`, in the same way.

## Contributing

Everyone can help, and not only with code:

- **Report a problem** or suggest an idea in the [issues](https://github.com/MartialEscudero/shotbrush/issues). For a security flaw, follow [SECURITY.md](SECURITY.md) instead.
- **Improve a translation**: the texts are in `locales/`, one file per language. Those of the capture and of the image editor are in [shotbrush-core](https://github.com/MartialEscudero/shotbrush-core).
- **Improve the capture or the editor**: their code is in [shotbrush-core](https://github.com/MartialEscudero/shotbrush-core) too, shared with [Panoplie](https://github.com/MartialEscudero/panoplie).

You can work with or without an AI assistant. The rules are the same for everyone:

- [AGENTS.md](AGENTS.md): the project, its commands, its architecture and the rules of every change. Start here.
- [docs/RELEASE.md](docs/RELEASE.md): how a version is released.
- [brand/README.md](brand/README.md): the logo and its rules.

The `Makefile` gives a short name to every command: run `make` to list them.

Work on a branch, run `npm run dev` while coding, then `make check` before opening a pull request: the CI runs the same checks.

## License

ShotBrush is released under the [Mozilla Public License 2.0](LICENSE). You may use, change and share it, including in a larger project, as long as the files of ShotBrush that you change stay available under the same license.

The licenses of the libraries it includes are in [public/THIRD_PARTY_LICENSES.txt](public/THIRD_PARTY_LICENSES.txt).

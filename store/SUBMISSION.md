# Store submission

What to paste in the forms of the Chrome Web Store, of Edge Add-ons and of Firefox Add-ons. The steps before and after are in [docs/RELEASE.md](../docs/RELEASE.md). Publishing stays a manual step of the maintainer. When a permission or a feature changes, update this file in the same change.

## Every store

| Field             | Value                                                                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Name              | `extName` in `public/_locales/`, read from the package                                                                                   |
| Short description | `extDescription` in `public/_locales/`, 132 characters at most, read from the package                                                    |
| Description       | `store/listing/`, one file per language                                                                                                  |
| Screenshots       | `store/screenshots/`, one folder per language, in the order of the file names. Firefox takes one set for every language: the English one |
| Icon              | `public/icon/128.png`                                                                                                                    |
| Website           | <https://shotbrush.panoplie.app>                                                                                                         |
| Support           | <https://github.com/MartialEscudero/shotbrush/issues>                                                                                    |
| Privacy policy    | <https://shotbrush.panoplie.app/privacy/>                                                                                                |

Never list sites or brands in a description: the Chrome Web Store refused the 1.0.0 of Panoplie for it, as [keyword spam](https://developer.chrome.com/docs/webstore/program-policies/listing-requirements).

`npm run screenshots` makes the images again, to run when the interface changes. It needs Google Chrome: outside macOS, give its path in `CHROME_PATH`.

## Chrome Web Store

- Package: `.output/shotbrush-<version>-chrome.zip`
- Category: Tools
- Default language: English

### Single purpose

> ShotBrush takes a screenshot of the web page the user has open (visible part, area or full page) and opens it in an image editor, to crop, annotate, blur and export it.

### Permissions

**activeTab**

> Gives access to the current tab only when the user clicks the icon of ShotBrush or presses one of its shortcuts. It is needed to show the capture menu in the page and to take the picture of its visible part. Without it, ShotBrush would need permanent access to every site.

**scripting**

> Runs the capture script in the current tab, after the click or the shortcut. The script shows the menu, lets the user pick an area, scrolls the page to take it in full and holds its sticky elements meanwhile, then puts the page back as it was. All the code is inside the package.

**storage**

> Keeps the settings of the user: language, light or dark mode, format and quality of the export. The screenshots and the content of the pages are never kept there.

**clipboardRead** (optional)

> Asked the first time the user clicks "Paste an image" in the editor. The clipboard is read only on that click.

### Remote code

> No, I am not using remote code.

### Data usage

Tick "Website content" only. Google asks to declare the data an extension handles [even when it stays on the device](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), and a screenshot is a picture of the page. ShotBrush sends none of it to its author or to a third party. The three certifications then hold:

- No sale or transfer of user data to third parties.
- No use of user data for a purpose unrelated to the single purpose.
- No use of user data to determine creditworthiness or for lending.

The links to our websites carry a fixed tag (`utm_source=shotbrush`) with nothing about the user or the page.

### Test instructions

> No account is needed. Open any public web page, click the ShotBrush icon or press Alt+Shift+S, then choose "Full page". The editor opens in a new tab with the image. The language can be changed in the settings.

## Edge Add-ons

- Package: `.output/shotbrush-<version>-edge.zip`
- Category: Productivity
- Single purpose, permissions and data use: the answers given to the Chrome Web Store, since both packages ask for the same permissions.

### Notes for certification

Asked at every submission. Answer "Yes" to the question about the info for testers, then paste:

> No account, password or other product is needed. Everything is free and works right after the install.
>
> How to test:
>
> 1. Open any public web page (not an edge:// page or the store, where browsers block extensions).
> 2. Click the ShotBrush icon, or press Alt+Shift+S. A small menu shows at the bottom of the page.
> 3. Choose "Full page". The page scrolls by itself, then the editor opens in a new tab with the image.
> 4. Pick a tool on the left, draw on the image, then click "Download as PNG". The arrow next to it gives the other formats.
>
> Good to know:
>
> - "Precise area" waits for a click on a block of the page, or for a frame drawn with the mouse.
> - The editor also opens an image of yours, with the image button of the menu.
> - "Paste an image" asks for clipboard access, on that click only.
> - The shortcuts of each type of capture have no default keys. They are set in edge://extensions/shortcuts.
>
> ShotBrush collects no data, makes no network request and uses no remote code. The source code is public: <https://github.com/MartialEscudero/shotbrush>

## Firefox Add-ons

- Package: `.output/shotbrush-<version>-firefox.zip`
- Source code: `.output/shotbrush-<version>-sources.zip`. Answer "Yes" to the question about minified or bundled code.
- Category: Photos, Music & Videos
- License: Mozilla Public License 2.0
- Data collection: none, already declared in the manifest

### Notes to reviewers

> ShotBrush is built with WXT (Vite) from TypeScript and React. The source archive has every file needed for the build.
>
> Requirements: Node.js 26 (see .nvmrc) with its npm. Any operating system.
>
> 1. Unpack the source archive and open a terminal in it.
> 2. npm ci
> 3. npm run build:firefox
>
> The result is in .output/firefox-mv2 and matches the submitted package. The dependencies come from npm, with their versions fixed in package-lock.json. One comes from GitHub: shotbrush-core, our own open source engine for the capture and the image editor, shared with our Panoplie extension. package-lock.json fixes its version and its checksum. Its readable source code is at <https://github.com/MartialEscudero/shotbrush-core/tree/v0.1.0>.
>
> No account is needed to test. Open any public web page, click the ShotBrush icon or press Alt+Shift+S, then choose "Full page". The editor opens in a new tab.
>
> Permissions:
>
> - activeTab, scripting: show the capture menu in the current tab and capture it, only after a click on the icon or a shortcut.
> - storage: language, light or dark mode, format and quality of the export. The screenshots are never stored: they stay in memory until the editor is closed.
>
> Warnings of the validator: they come from libraries installed from npm, not from our code.
>
> - "Unsafe assignment to innerHTML": React (react-dom). We never use dangerouslySetInnerHTML or innerHTML.
> - "The Function constructor is eval": pdfmake, which makes the PDF files. It is an old way to find the global object, Function("return this")(), kept as a fallback after globalThis. It never runs in Firefox, and the default Content Security Policy of the extension would block it.
>
> No analytics, no remote code, no network request. pdfmake can load files from an address, but we only give it images made in the editor, and its access to addresses is turned off.

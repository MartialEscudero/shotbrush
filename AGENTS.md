# AGENTS.md

Instructions for AI coding agents (Claude, Codex, Copilot, Cursor, Gemini and others) working on this repository. Human contributors should follow the same rules.

## Project

ShotBrush is a browser extension that captures a page (visible part, area or full page) and opens the image in an editor. It is made by [Panoplie](https://panoplie.app), and says so.

- Targets: Chrome (primary), Firefox and Edge, with one codebase.
- License: [Mozilla Public License 2.0](LICENSE).
- Languages: the interface is available in French, English, Spanish and German.
- The website, [shotbrush.panoplie.app](https://shotbrush.panoplie.app), lives in `website/`: a landing page, the list of the versions, the privacy policy and the legal notice.
- Status: in the Edge store, on its way to the Chrome and Firefox ones. A store without an address in `utils/support-links.ts` has its rating button disabled. The version in `package.json` is the reference. Only the maintainer raises it.

## Three repositories

- [shotbrush-core](https://github.com/MartialEscudero/shotbrush-core): the engine, with the capture, the editor, their texts and the components they use. **A change of the capture or of the editor is made there**, never copied here.
- [shotbrush](https://github.com/MartialEscudero/shotbrush): this extension.
- [panoplie](https://github.com/MartialEscudero/panoplie): the toolbox that uses the same engine.

`package.json` names the version of the engine, by its tag on GitHub. To try a change of `../shotbrush-core` before its release, run `make engine`: it installs a copy, not a link, which would load its own React next to the one of the extension. `make install` puts the released version back.

## Stack

[WXT](https://wxt.dev), React, TypeScript and SCSS with BEM naming, checked by ESLint, Stylelint, Prettier and Vitest. npm as package manager. Node is pinned in `.nvmrc` (run `nvm use`).

## Commands

```bash
npm install
npm run dev            # Chrome, with hot reload
npm run dev:edge
npm run dev:firefox
npm run build          # Chrome production build
npm run build:edge
npm run build:firefox
npm run zip            # store packages
npm run screenshots    # images of the store listings and of the website, with Google Chrome
npm run typecheck
npm run lint
npm run lint:css
npm run format
npm run format:check
npm run test
npm run check          # every check, and the Chrome and Firefox builds
make                   # the list of the short commands of the Makefile
```

The website has its own commands, to run in `website/`: `npm install`, `npm run dev`, `npm run build`. `.github/workflows/website.yml` builds it on every change and publishes it to GitHub Pages from `main`.

## Architecture

- `entrypoints/`: the background, the script injected for a capture, the editor page and the settings page (`options`).
- `components/`: the pages and the brand (logo, loader, colors in `base.scss`). `render-page.tsx` starts each page with its language and its theme.
- `utils/app.ts`: what the extension gives to the engine: its language, its colors and the buttons it adds to the menu.
- `locales/`: the texts of ShotBrush itself. `public/_locales/`: the name, the description and the shortcuts shown by the browser and the stores.
- `website/`: the site shotbrush.panoplie.app, built with [Astro](https://astro.build) in four languages, with its own `package.json`. Its texts are in `website/src/i18n/`, its store links in `website/src/config.ts`. A change to what the extension reads or keeps must also reach its privacy policy, in every language.
- `store/`: the texts and the screenshots of the store listings, one per language, and the answers to the store forms, permission by permission.
- `scripts/site-screenshots/`: makes the images of `store/screenshots/` and of the website again, with the real extension on a made-up page. Its texts are in `page.mjs`.
- `brand/`: the logo and its rules, in `brand/README.md`.
- `docs/RELEASE.md`: how a version is released.

## Rules

Each rule comes with its reason, so you can tell when it applies and when it does not. If a rule seems to block a legitimate need, ask instead of working around it.

### Never break these

- **Permissions**: `storage`, `activeTab` and `scripting` only, plus `clipboardRead` when the user asks to paste. No access to every site: the extension acts on a click or a shortcut. Explain any new permission in the pull request.
- **Privacy**: no analytics, no tracking, no data collection, no network request. No remote code.
- **Inspected page**: leave no trace. The capture puts the page back as it was, even when it fails.
- **Browsers**: use `browser` from `wxt/browser`, never `chrome.*`, and test in Chrome and in Firefox. See the [notes of Panoplie on browsers](https://github.com/MartialEscudero/panoplie/blob/main/docs/BROWSERS.md).
- **Accessibility**: WCAG 2.2 level AA. Semantic HTML, full keyboard use, a visible focus, a label on every control, never color alone. See the [rules of Panoplie](https://github.com/MartialEscudero/panoplie/blob/main/docs/ACCESSIBILITY.md).
- **Styles**: BEM classes in SCSS, colors from the tokens of the extension, sizes in `rem`.

### Code style

- Keep it simple and direct. No abstraction, wrapper or generic code for hypothetical future needs. The code must stay easy to read for occasional open source contributors.
- Handle errors explicitly. Never use an empty `catch` or a silent fallback that hides a bug. An inspection tool that swallows an error shows wrong results with no warning.
- No debug logs (`console.log`), unused imports or commented-out code in committed code. They end up in the published package and in the users' console.
- No comments, except a single line explaining a "why" the code cannot show (security, privacy, browser bug workaround, external constraint). Comments that paraphrase the code go stale.
- Do not modify or delete existing comments: they record context that the current task may not know. The only exception is a comment that your change makes wrong: correct it in the same change, because a false comment is worse than none.
- Only change code related to the task. No opportunistic refactoring, renaming or reformatting. Small diffs keep reviews focused and history readable.
- Use the standard hyphen (`-`). Never use the em dash or the en dash, in code, strings or docs. This is the maintainer's typography choice, kept consistent across the project.

### Translations

- Every user-facing string goes through i18n, imported from `@/utils/i18n`. A hardcoded string shows up untranslated for every user of another language.
- Add each new key to every locale file in the same change. A test compares their keys, on the website too.

### Tests

- Cover pure logic with Vitest, in a `.test.ts` file next to it.
- A tested module, and what it imports, uses relative paths: Vitest does not know the `@/` alias.

### Dependencies

- Do not add a dependency without the maintainer's approval. Prefer native browser and platform APIs. Every dependency adds weight to the package, widens the supply chain attack surface and gives store reviewers more code to check.
- When a dependency ships inside the extension package, add its license text to `public/THIRD_PARTY_LICENSES.txt`. Most open source licenses require the notice to travel with the code, and the build does not copy it from `node_modules`.
- Always use the latest supported version (LTS when available) with no known vulnerability. Run `npm audit` after any install and report issues instead of ignoring them. An extension runs on every page its users visit, so a vulnerable dependency exposes all of them.
- Some packages are held below their latest major version on purpose: TypeScript stays on 6.x because `typescript-eslint` does not support 7 yet, and Sass stays on 1.x because Vite only supports Sass 1. Check these constraints again before upgrading.

### Before saying a task is done

Each browser gets its own build, so a change can pass in Chrome and fail in Firefox. Edge shares the engine of Chrome: `make check` adds its build. Run and fix everything you broke:

```bash
npm run check
```

The CI (`.github/workflows/ci.yml`) runs the same checks on every pull request, push to `main` and version tag, along with `npm audit` and the store packages.

### Git

- Never commit or push unless explicitly asked. The maintainer reviews every change before it enters the history.
- Never run destructive commands (`rm -rf`, `git reset --hard`, `git push --force`, branch deletion) without explicit confirmation. They lose work that cannot be recovered.
- Never publish to the stores (`wxt submit`). Publishing is irreversible and stays a manual decision of the maintainer.
- Commit messages are in English, with a space before the colon: `type : description` (for example `feat : add a settings page`). A consistent format keeps the history readable and the changelog easy to write.
- Allowed types: `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `build`, `ci`, `chore`, `perf`.
- Do not add `Co-Authored-By` trailers. This is the maintainer's choice for the commit history.

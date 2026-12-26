# ShotBrush brand

A camera, in the colors of Panoplie. The SVG files are the sources.

| You need                                                  | File                       |
| --------------------------------------------------------- | -------------------------- |
| The icon of the extension, with a margin (96 px and more) | `shotbrush-icon.svg`       |
| The icon without a margin, next to a text, or at 32-48 px | `shotbrush-icon-full.svg`  |
| The icon at 16 px, such as a favicon                      | `shotbrush-icon-small.svg` |
| The button in the toolbar of the browser, and only there  | `shotbrush-toolbar.svg`    |

| Name  | Value     | Used for                              |
| ----- | --------- | ------------------------------------- |
| Ink   | `#1F2430` | The square and the ring of the camera |
| Paper | `#F4F1EA` | The camera                            |
| Wood  | `#B7793F` | The lens                              |

## Rules

- Keep the camera solid: thin lines disappear in the toolbar of a browser.
- `shotbrush-icon-small.svg` is drawn on a 16 px grid. Do not shrink another file to that size.
- `shotbrush-toolbar.svg` has no square, so that the camera fills the button. Its ink edge shows it on a light toolbar.
- Do not change the colors, stretch the logo, turn it or add an effect to it.

## Changing the logo

The extension draws its logo and its loader from `utils/logo.ts`, its icons are in `public/icon/`, and those of the toolbar in `public/toolbar/`. The website has its own copies in `website/public/`: `icon.svg`, `icon-96.png`, `apple-touch-icon.png` and `logos/shotbrush.svg`, and its captures show the logo too (`make screenshots`). Panoplie shows it from `assets/shotbrush.svg`. Update them together.

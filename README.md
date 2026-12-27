# MagicHomework

A MediaWiki skin that makes a wiki look like homework written on a long scroll of parchment lying on a
floor, with glowing, hollow-lettered menus floating at either side. Four colour themes, chosen by the reader.

![MagicHomework, Red & Gold theme](screenshots/MagicHomework-redgold.jpg)

- **MediaWiki:** 1.43 (LTS) to 1.47
- **License:** GPL-2.0-or-later (see `LICENSE`). Bundled fonts are under the SIL Open Font License 1.1
  (`resources/fonts/`).
- **Documentation:** [Skin:MagicHomework](https://www.mediawiki.org/wiki/Skin:MagicHomework) on mediawiki.org

## Features
- One continuous parchment scroll with rolled ends and rods, on a floor with a rug.
- Four colour themes, switched with buttons in the left panel and remembered in the reader's browser:
  Red & Gold, Yellow & Black, Blue & Silver and Green & Silver.
- Handwriting-style body text and calligraphic menu lettering. All fonts are bundled; the skin makes no
  requests to Google Fonts or other outside sites.
- User preferences, watchlist and other personal links at the bottom of the right-hand panel.
- Ink-drop bullets for lists, category lists and CategoryTree.
- Responsive: on narrow screens the two menus sit side by side above the scroll.
- All artwork is original to this skin; no names, crests or logos from any book or film series.

## Installation
1. Put the skin in a folder called `MagicHomework` inside your wiki's `skins` folder:
   ```bash
   cd skins
   git clone https://github.com/williamsrdan/mediawiki-skins-MagicHomework.git MagicHomework
   ```
   Or download a release ZIP from the [Releases](https://github.com/williamsrdan/mediawiki-skins-MagicHomework/releases)
   page, unzip it and rename the folder to `MagicHomework`, so that `skins/MagicHomework/skin.json` exists.
2. Add to the end of `LocalSettings.php`:
   ```php
   wfLoadSkin( 'MagicHomework' );
   $wgDefaultSkin = 'magichomework';   // optional: make it the default skin
   ```
3. Check `Special:Version` on your wiki: MagicHomework should be listed under *Skins*.

Keeping another skin (such as Timeless or Vector) loaded as well makes it easy to switch back.

## Configuration
Optional settings for `LocalSettings.php`, after `wfLoadSkin( 'MagicHomework' );`:

| Setting | Description | Default |
|---|---|---|
| `$wgMagicHomeworkLogo` | Logo image at the top of the left panel, set like `$wgLogo`. | `null` (site name shown as text) |
| `$wgMagicHomeworkWordmark` | Image shown instead of the site name text. | `null` |

If you see "Could not open ... GlobalIdGenerator" errors on some hosts, point `$wgTmpDirectory` at a folder
that exists and is writable (for example `"$IP/cache/tmp"`). This is not specific to the skin.

## Customising
The themes are CSS classes on the `<html>` element: `mh-theme-red`, `mh-theme-yellow`, `mh-theme-blue` and
`mh-theme-green`. Add your own rules on `MediaWiki:Magichomework.css`, which is loaded only for this skin.

## Themes
| Red & Gold | Yellow & Black |
|---|---|
| ![Red & Gold](screenshots/MagicHomework-redgold.jpg) | ![Yellow & Black](screenshots/MagicHomework-yellowblack.jpg) |
| **Blue & Silver** | **Green & Silver** |
| ![Blue & Silver](screenshots/MagicHomework-bluesilver.jpg) | ![Green & Silver](screenshots/MagicHomework-greensilver.jpg) |

## Known limitations
- Extensions with their own panels or dialogs (VisualEditor, Echo, Collection) are not styled individually.
- MobileFrontend has not been tested; the skin has its own responsive layout.
- The theme buttons need JavaScript. Without it the skin uses the Red & Gold theme.

## Credits
- Layout and PHP template derived from the [Timeless](https://www.mediawiki.org/wiki/Skin:Timeless) skin
  (GPL-2.0-or-later) by Isarra Yos and contributors.
- Fonts: Caveat, Cinzel Decorative and Fondamento, SIL Open Font License 1.1.
- Skin by WilliamsRDan, built with Claude (Anthropic).

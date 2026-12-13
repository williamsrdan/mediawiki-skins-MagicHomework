
# MagicHomework (MediaWiki 1.43 skin)

A parchment-scroll skin: two floating glowing menus, a long continuous scroll on a floor with a rug,
four colour themes (Red & Gold, Yellow & Black, Blue & Silver, Green & Silver) with a picker in the left menu,
and the User Preferences links at the bottom of the right menu. Based on the layout of the Timeless skin
(GPL-2.0-or-later); all graphics are generated for this skin; fonts are bundled (SIL OFL, see resources/fonts).

## Install
1. Upload the `MagicHomework` folder to `<wiki>/skins/`.
2. In `LocalSettings.php`, keep Timeless loaded as a fallback and add:

       wfLoadSkin( 'Timeless' );
       wfLoadSkin( 'MagicHomework' );
       $wgDefaultSkin = 'magichomework';

3. Optional (fixes the "Could not open ... GlobalIdGenerator" error seen on some hosts):
   `$wgTmpDirectory = "$IP/cache/tmp";` and make sure that folder exists and is writable.
4. Reload the wiki. If styles look stale, add `?action=purge` or clear the browser cache.

To go back, change `$wgDefaultSkin` to `'timeless'`. Visitors can also pick a skin in Preferences.

## Compatibility
Works with MediaWiki 1.43 (LTS) through 1.47 (LTS). From 1.47 MediaWiki renamed the "namespaces" tab group to "associated-pages"; the skin accepts either.

## Themes

<img width="1429" height="680" alt="MagicHomework-redgold" src="https://github.com/user-attachments/assets/d896d627-4338-47c6-a3af-3fc7fa7587ff" />

<img width="1429" height="680" alt="MagicHomework-greensilver" src="https://github.com/user-attachments/assets/f6f90ca5-0c08-4c27-8b6b-cb776d8bc462" />

<img width="1429" height="680" alt="MagicHomework-bluesilver" src="https://github.com/user-attachments/assets/a659fae8-8202-4c73-9e4b-5669fd7dc901" />

<img width="1429" height="680" alt="MagicHomework-yellowblack" src="https://github.com/user-attachments/assets/3024015c-6e41-4c99-b2bb-a73a9ff17531" />


# mediawiki-skins-MagicHomework
MediaWiki Skin themed somewhat to JK Rowling's Harry Potter

# MagicHomework (MediaWiki 1.47 skin)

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

Not yet tested on a live MediaWiki (the build sandbox could not install MediaWiki's dependencies); styling was tested
in a browser against the skin's real markup. Please report anything odd on special pages or edit forms.

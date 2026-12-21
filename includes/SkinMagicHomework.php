<?php

namespace MediaWiki\Skin\MagicHomework;

use MediaWiki\Html\Html;
use MediaWiki\Output\OutputPage;
use SkinTemplate;

/**
 * SkinTemplate class for the MagicHomework skin
 *
 * Derived from the Timeless skin (GPL-2.0-or-later).
 *
 * @ingroup Skins
 */
class SkinMagicHomework extends SkinTemplate {

	/**
	 * Apply the visitor's saved colour theme before the page paints, so there is no flash of the
	 * default theme. The choice itself is stored by resources/main.js in localStorage ('mh-theme').
	 *
	 * @param OutputPage $out
	 */
	public function initPage( OutputPage $out ) {
		parent::initPage( $out );

		$script = "(function(){try{var t=localStorage.getItem('mh-theme');"
			. "if(/^(red|yellow|blue|green)\$/.test(t)){"
			. "document.documentElement.className+=' mh-theme-'+t;}}catch(e){}}());";
		$out->addHeadItem(
			'magichomework-theme',
			Html::inlineScript( $script, $out->getCSP()->getNonce() )
		);
	}
}

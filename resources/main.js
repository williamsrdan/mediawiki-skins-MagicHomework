/* MagicHomework: colour theme picker. The theme is a class on <html>, remembered in localStorage;
 * the same class is applied before first paint by a tiny script in the page head. */
( function () {
	var KEY = 'mh-theme',
		THEMES = [ 'red', 'yellow', 'blue', 'green' ],
		root = document.documentElement;

	function current() {
		for ( var i = 0; i < THEMES.length; i++ ) {
			if ( root.classList.contains( 'mh-theme-' + THEMES[ i ] ) ) {
				return THEMES[ i ];
			}
		}
		return 'red';
	}

	function apply( theme ) {
		THEMES.forEach( function ( t ) {
			root.classList.remove( 'mh-theme-' + t );
		} );
		root.classList.add( 'mh-theme-' + theme );
		var buttons = document.querySelectorAll( '.mh-theme-btn' );
		Array.prototype.forEach.call( buttons, function ( b ) {
			b.setAttribute( 'aria-pressed', b.getAttribute( 'data-mh-theme' ) === theme ? 'true' : 'false' );
		} );
	}

	function init() {
		apply( current() );
		var picker = document.getElementById( 'p-mh-theme' );
		if ( !picker ) {
			return;
		}
		picker.addEventListener( 'click', function ( e ) {
			var btn = e.target.closest ? e.target.closest( '.mh-theme-btn' ) : null;
			if ( !btn ) {
				return;
			}
			var theme = btn.getAttribute( 'data-mh-theme' );
			apply( theme );
			try {
				localStorage.setItem( KEY, theme );
			} catch ( err ) { /* storage unavailable: the choice just lasts for this page */ }
		} );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );

/* Owl Carousel measures slide widths while webfonts and images are still
   loading, which can leave slides mis-spaced on first paint. Recalculate
   once the page has fully loaded and again when the fonts settle. */
(function () {
    function recalc() {
        if (window.jQuery) {
            window.jQuery(window).trigger('resize');
        }
    }

    if (window.jQuery) {
        window.jQuery(window).on('load', function () {
            setTimeout(recalc, 120);
        });
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
            setTimeout(recalc, 120);
        });
    }
})();

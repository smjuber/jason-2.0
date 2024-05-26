/*
Template:    Template Name - Template Category
Author:      SMJUBER
Author URI:  https://smjuber.site
Version:     2.0
Description: Documentaiton Page
---------------------------------------*/

/* Custom Js */
(function($) {
	"use strict";
	
	// your code here

	// Page scroll animation 
	$('.page-scroll').on("click", function (e) {
        var anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $(anchor.attr('href')).offset().top
        }, 1000);
        e.preventDefault();
    });

})(jQuery);

/////////////////////////////////////////////////////////////////////////////
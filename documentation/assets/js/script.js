/*
Template:    Template Name - Template Category
Author:      Agency Name
Author URI:  https://agencyname.com
Version:     1.0.0
Description: Documentaiton Page
---------------------------------------*/

/* Custom Js */
(function($) {
	"use strict";
	
	// your code here

	// Page scroll animation 
	$('a.page-scroll').on("click", function (e) {
        var anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $(anchor.attr('href')).offset().top
        }, 1000);
        e.preventDefault();
    });

})(jQuery);

/////////////////////////////////////////////////////////////////////////////
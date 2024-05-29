/**
*
* ---------------------------------------------------------------------------
*
* Template:     Jason Multipurpose Template
* Author:       SMJUBER
* Author URI:   https://smjuber.site
* Version:      2.0
* File:         Doc Script
* Last Update:  May 29, 2024
*
* --------------------------------------------------------------------------- 
*
*/

/* Custom Js */

jQuery(function($) { 
	'use strict';
	
	$(document).ready(function () {

		// your code here

		// Page scroll animation 
		$('.page-scroll').on("click", function (e) {
	        var anchor = $(this);
	        $('html, body').stop().animate({
	            scrollTop: $(anchor.attr('href')).offset().top
	        }, 1000);
	        e.preventDefault();
	    });

		// Popover
	    document.querySelectorAll('[data-bs-toggle="popover"]').forEach(popoverEl => new bootstrap.Popover(popoverEl))

	})

});

/////////////////////////////////////////////////////////////////////////////
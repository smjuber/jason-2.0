/**
*
* ---------------------------------------------------------------------------
*
* Template:     Jason Multipurpose Template
* Author:       SMJUBER
* Author URI:   https://smjuber.site
* Version:      2.0
* File:         Doc Script
* Last Update:  June 20, 2024
*
* --------------------------------------------------------------------------- 
*
*/

/* Custom Js */

jQuery(function($) { 
	'use strict';
	
	$(document).ready(function () {

		/*** Page scroll animation ***/ 
		$('.page-scroll').on("click", function (e) {
			var anchor = $(this);
	    	$('html, body').stop().animate({
	    		scrollTop: $(anchor.attr('href')).offset().top
	    	}, 1000);
	    	e.preventDefault();
	    });

		/*** Popover ***/
		$('[data-bs-toggle="popover"]').popover({ trigger: "hover" });

	})

});

/////////////////////////////////////////////////////////////////////////////
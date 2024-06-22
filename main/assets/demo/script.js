
/**
*
* ---------------------------------------------------------------------------
*
* Template:     Jason Multipurpose Template
* Author:       SMJUBER
* Author URI:   https://smjuber.site
* Version:      2.0
* File:         Demo Preview Script
* Last Update:  June 20, 2024
* 
* --------------------------------------------------------------------------- 
*
*/

/* Custom Js */

jQuery(function($) { 
    'use strict';

    $(document).ready(function () {

    	// Scroll Down
        const smjuberScrollDown = $('.scroll-down');
        const smjuberScrollUp = $('.scroll-progress');
        smjuberScrollDown.on('click', function(e) {
            e.preventDefault();
            $('html, body').animate({ scrollTop: $('#page-main').offset().top}, 1500, 'linear');
        });


        // Scroll Progress
        const progressPath = document.querySelector('.progress-wrap path');
        const pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';      
        const updateProgress = function () {
            const scroll = $(window).scrollTop();
            const height = $(document).height() - $(window).height();
            const progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;
        }
        updateProgress();
        $(window).scroll(updateProgress);   
        const offset = 50;
        const duration = 550;
        jQuery(window).on('scroll', function() {
            if (jQuery(this).scrollTop() > offset) {
                jQuery('.progress-wrap').addClass('active-progress');
            } else {
                jQuery('.progress-wrap').removeClass('active-progress');
            }
        });             
        jQuery('.progress-wrap').on('click', function(event) {
            event.preventDefault();
            jQuery('html, body').animate({scrollTop: 0}, duration);
            return false;
        })

    });

});

/**
*
* ---------------------------------------------------------------------------
*
* Template:     Jason Multipurpose Template
* Author:       SMJUBER
* Author URI:   https://smjuber.site
* Version:      2.0
* File:         Demo Preview Script
* Last Update:  May 29, 2024
* 
* 
* --------------------------------------------------------------------------- 
*
*/

/* Custom Js */

jQuery(function($) { 
    'use strict';

    $(document).ready(function () {

    	// Scroll Down
        var smjuberScrollDown = $('.scroll-down');
        var smjuberScrollUp = $('.scroll-progress');
        smjuberScrollDown.on('click', function(e) {
            e.preventDefault();
            $('html, body').animate({ scrollTop: $('#page-main').offset().top}, 1500, 'linear');
        });


        // Scroll Progress
        var progressPath = document.querySelector('.progress-wrap path');
        var pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';      
        var updateProgress = function () {
            var scroll = $(window).scrollTop();
            var height = $(document).height() - $(window).height();
            var progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;
        }
        updateProgress();
        $(window).scroll(updateProgress);   
        var offset = 50;
        var duration = 550;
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
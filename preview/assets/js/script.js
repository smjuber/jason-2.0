/**
*
* ---------------------------------------------------------------------------
*
* Template:     Jason Multipurpose Template
* Author:       SMJUBER
* Author URI:   https://smjuber.com
* Version:      2.0
* File:         Main Script
* Last Update:  June 25, 2024
* 
* --------------------------------------------------------------------------- 
*
*/

/* Custom Js - All Pages */

jQuery(function($) { 
    'use strict';

    $(document).ready(function () {

        /*** Preloader setting ***/
        setTimeout(function() {
            $('body').addClass('loaded');
        }, 3500);
        
        
        /*** Video Background ***/
        jQuery("#bgndVideo").YTPlayer();

        
        /*** Last Word Style ***/
        $(".highlight-last-word").html(function() {
            const highLightText = $(this).text().trim().split(' ');
            const highLightLastWord = highLightText.pop();
            return highLightText.join(' ') + (highLightText.length > 0 ? ' <strong>' + highLightLastWord + '</strong>' : highLightLastWord);
        });


        /*** Isotope SetUp ***/
        $('.portfolio-menu li').on('click', function(){
            $('.portfolio-menu li').removeClass('active-port');
            $(this).addClass('active-port');
        });

        const $container = $('.portfolios-row');
        $container.isotope({
            itemSelector: '.col',
            layoutMode: 'fitRows'
        });
        
        $('.portfolio-menu').on( 'click', 'a', function() {
            const filterValue = $(this).attr('data-filter');
            $container.isotope({ filter: filterValue });
            return false;
        });


        /*** Popover ***/
        $('[data-bs-toggle="popover"]').popover({ trigger: "hover" });
    

        /*** Auto Height Home Page Size ***/
        screenheight();
        function screenheight() {
            const homeSection = $('.home-page #section-home');
            homeSection.css({
                'height': $(window).height() + 'px'
            });
            return false;
        }
        $(window).resize(screenheight);


        /*** Navbar Auto Change ***/
        $(window).on('scroll', function () {
            if ($(window).scrollTop() > 50) {
                $('.main-navbar').removeClass('animated-header');           
            } else {
                $('.main-navbar').addClass('animated-header');            
            }
            return false;
        });


        /*** Spyscroll Menus ***/
        $('.header-nav-scrollspy').scrollspy({ target: '.single-page-nav-menu' });
        $('.sidebar-nav-scrollspy').scrollspy({ target: '.off-canvas-navmenu' });


        /*** Off Canvas Sidebar ***/
        jasonOffCanvasSidebar();
        function jasonOffCanvasSidebar() {
            $('#sidebar-toggle').on('click', function(event) {
                event.preventDefault();
                $('.off-canvas-sidebar').addClass('open');
                $('.off-canvas-overlay').addClass('on');
                $('.page-header, .main-navbar, .main-content, .page-footer').addClass('background-blur-mode');
                $('body').addClass('off-canvas-unscroll');
            });
            $('.off-canvas-sidebar-close-button, .off-canvas-overlay, .off-canvas-sidebar-close-button path').on('click', function(event) {
                if (event.keyCode == 27 || event.target.className == 'close' || event.target == this ) {
                    $('.page-header, .main-navbar, .main-content, .page-footer').removeClass('background-blur-overlay');
                    $('.off-canvas-overlay').removeClass('on');
                    $('.off-canvas-sidebar').removeClass('open');
                    $('body').removeClass('off-canvas-unscroll');
                }
            });
        }
        

        /*** Back To Top ***/
        $(window).on('scroll', function(){
            if ($(this).scrollTop() > 100) {
                $('.scroll-top').slideDown();
            } else {
                $('.scroll-top').slideUp();
            }
        });
        $('.scroll-top').on('click', function(){
            $('html, body').animate({scrollTop : 0},1000);
            return false;
        });


        /*** Typed JS ***/
        $('#type').typed({
            stringsElement: $('#in-details'),
            typeSpeed: 100,
            backDelay: 500,
            loop: true,
            contentType: 'html',
            loopCount: false
        });


        /*** Fast Scroll For Navigation Menu ***/
        $('.home-page .single-page-nav-item').on('click', function (e) {
            const anchor = $(this);
            $('html, body').stop().animate({
                scrollTop: $(anchor.attr('href')).offset().top
            }, 1000);
            e.preventDefault();
        });


        /*** Wow JS ***/
        new WOW( {mobile: false} ).init(); 


        /*** PureCounter ***/
        new PureCounter({
            selector: '.purecounter'
        });


        /*** Detect form input are not empty ***/
        $(".contact-form-wrapper .form-control, .comment-form-wrapper .form-control").on("input", function() {
            if ($(this).val()) {
                $(this).addClass("hasValue");
            } else {
                $(this).removeClass("hasValue");
            }
        });


        /*** Magnific Popup ***/
        // Profile Gallery Slider Image
        $('.profile-gallery-slider-popup').magnificPopup({
            type:'image',
            gallery:{enabled:true}
        });

        // Profile Gallery Masonry Grid Image
        $('.profile-gallery-masonry-popup').magnificPopup({
            type:'image',
            gallery:{enabled:true},
            zoom:{enabled: true, duration: 350}
        });

        // Profile Gallery Video Popup & Contact Form Map Popup
        $('.video-popup, .map-popup').magnificPopup({
            type: 'iframe',
            mainClass: 'mfp-fade',
            removalDelay: 150,
            preloader: false,
            fixedContentPos: false
        });

        // Portfolio Gallery Image
        $('.portfolio-popup').magnificPopup({
            type:'image',
            gallery:{enabled:true},
            zoom:{enabled: true, duration: 350},
            image: {
            verticalFit: true,
            titleSrc: function(item) {
                return item.el.attr('title') + '<a class="magnifiq-popup-source-link" href="'+item.el.attr('data-source')+'">Know More</a>';
            }
          }
        });


        /*** Fit Vids ***/
        const jasonPageBody = $( 'body' );
        jasonPageBody.fitVids();


        /*** Scroll Progress ***/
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
        });


        /*** Slick Slider ***/
        // Home Slider
        $('.home-slider').slick({
            dots: false,
            infinite: true,
            speed: 500,
            fade: true,
            cssEase: 'linear',
            autoplay: true,
            autoplaySpeed: 3000,
            draggable: false,
            pauseOnHover: false
        });

        // Profile Galelry Slider
        const slickOpts = {
                slidesToShow: 1,
                slidesToScroll: 1,
                cssEase: 'linear',
                speed: 700,
                arrows: false,
                autoplay: true,
                autoplaySpeed: 3000,
                dots: true,
                customPaging: function(slick,index) {
                    return '<a>' + (index + 1) + '</a>';
                }
            };
        $('.profile-gallery-slider-wrapper').slick(slickOpts);

        // Testimonial Slider 
        $('.testimonial-slider').slick({
            dots: true,
            infinite: true,
            speed: 500,
            cssEase: 'linear',
            arrows: false,
            autoplay: true,
            autoplaySpeed: 3000,
            pauseOnHover: true
        });

    });

});

////////////////////////////////
/**
*
* ---------------------------------------------------------------------------
*
* Template :    Jason Multipurpose Template
* Author :      SMJUBER
* Author URI :  https://smjuber.site
* Version :     2.0
*
* --------------------------------------------------------------------------- 
*
*/

/* Custom Js - All Pages */

jQuery(function($) { 'use strict';

    $(document).ready(function () {

        
        // loader setting

        setTimeout(function() {
            $('body').addClass('loaded');
        }, 3500);
        

        // Isotope SetUp

        $('.portfolio-menu li').on('click', function(){
            $('.portfolio-menu li').removeClass('active-port');
            $(this).addClass('active-port');
        });

        var $container = $('#portfolio');
        $container.isotope({
          itemSelector: '.col-sm-4',
          layoutMode: 'fitRows'
        });
        
        $('#filters').on( 'click', 'a', function() {
          var filterValue = $(this).attr('data-filter');
          $container.isotope({ filter: filterValue });
          return false;
        });


        // Popover

        document.querySelectorAll('[data-bs-toggle="popover"]').forEach(popoverEl => new bootstrap.Popover(popoverEl))
    

        // Auto Height Home Page Size

        function screenheight() {
            var homePage = $('#page-header');

            homePage.css({
                'height': $(window).height() + 'px'
            });
            return false;
        }

        screenheight();
        $(window).resize(screenheight);


        // Navbar Auto Change

        $(window).on('scroll', function () {
            if ($(window).scrollTop() > 50) {
                $('.main-navbar').removeClass('animated-header');           
            } else {
                $('.main-navbar').addClass('animated-header');            
            }
            return false;
        });


        // Off Canvas Sidebar

        jasonOffCanvasSidebar();

        function jasonOffCanvasSidebar() {
            $('#sidebar-toggle').on('click', function(event) {
                event.preventDefault();
                $('.off-canvas-sidebar').addClass('open');
                $('.off-canvas-overlay').addClass('on');
                $('.page-header, .main-navbar, .main-content, .page-footer').addClass('background-blur-mode');
                $('body').addClass('off-canvas-unscroll');
            });
            $('.off-canvas-sidebar-close, .off-canvas-overlay').on('click keydown', function(event) {
                if (event.keyCode == 27 || event.target.className == 'close' || event.target == this ) {
                    $('.page-header, .main-navbar, .main-content, .page-footer').removeClass('background-blur-overlay');
                    $('.off-canvas-overlay').removeClass('on');
                    $('.off-canvas-sidebar').removeClass('open');
                    $('body').removeClass('off-canvas-unscroll');
                }
            });
        }
        

        // Back To Top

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


        // Typed JS

        $('#type').typed({
            stringsElement: $('#in-details'),
            typeSpeed: 100,
            backDelay: 500,
            loop: true,
            contentType: 'html',
            loopCount: false
        });


        // Fast Scroll For Navigation Menu

        $('.single-page-nav-item').on('click', function (e) {
            var anchor = $(this);
            $('html, body').stop().animate({
                scrollTop: $(anchor.attr('href')).offset().top
            }, 1000);
            e.preventDefault();
        });


        // Wow JS

        new WOW( {mobile: false} ).init(); 


        // PureCounter

        new PureCounter({
            selector: '.purecounter'
        });


        // Detect form input are not empty
        $(".contact-form-wrapper .form-control, .comment-form-wrapper .form-control").on("input", function() {
            if ($(this).val()) {
              $(this).addClass("hasValue");
            } else {
              $(this).removeClass("hasValue");
            }
        });


        // Magnific Popup

        $('.profile-gallery-slider-popup').magnificPopup({
            type:'image',
            gallery:{enabled:true}
        });

        $('.profile-gallery-masonry-popup').magnificPopup({
            type:'image',
            gallery:{enabled:true},
            zoom:{enabled: true, duration: 350}
        });

        $('.video-popup, .map-popup').magnificPopup({
            type: 'iframe',
            disableOn: 700,
            mainClass: 'mfp-fade',
            removalDelay: 150,
            preloader: false,
            fixedContentPos: false
        });

        // Fit Vids

        var jasonPageBody = $( 'body' );
        jasonPageBody.fitVids();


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
        });


        $('.header-slider').slick({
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


        // var $slider = $('.profile-gallery-slider-wrapper');
        // var $progressBar = $('.progress');
        // var $progressBarLabel = $( '.slider__label' );

        // $slider.on('beforeChange', function(event, slick, currentSlide, nextSlide) {   
        //     var calc = ( (nextSlide) / (slick.slideCount-1) ) * 100;

        //     $progressBar.css('background-size', calc + '% 100%').attr('aria-valuenow', calc );

        //     $progressBarLabel.text( calc + '% completed' );
        // });

        // $slider.slick({
        //     slidesToShow: 1,
        //     slidesToScroll: 1,
        //     speed: 400
        //     });  
        // });

        $('.profile-gallery-slider-wrapper').slick({
            dots: false,
            infinite: true,
            speed: 500,
            // fade: true,
            cssEase: 'linear'
            // autoplay: true,
            // autoplaySpeed: 3000
            // draggable: false,
            // pauseOnHover: false
        });

        $('.testimonial-carousel').slick({
            dots: true,
            infinite: true,
            speed: 500,
            // fade: true,
            cssEase: 'linear',
            autoplay: false,
            autoplaySpeed: 3000
            // draggable: false,
            // pauseOnHover: false
        });

        $('.portfolio-carousel').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            dots: false,
            arrows: true,
            infinite: false,
            speed: 500,
            // fade: true,
            cssEase: 'linear',
            autoplay: false,
            autoplaySpeed: 3000
            // draggable: false,
            // pauseOnHover: false
        });

        $('.post-carousel').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            dots: false,
            arrows: true,
            infinite: false,
            speed: 500,
            // fade: true,
            cssEase: 'linear',
            autoplay: false,
            autoplaySpeed: 3000
            // draggable: false,
            // pauseOnHover: false
        });

    });

});

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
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


        // Magnific Popup

        $('.profile-slider-gallery-popup').magnificPopup({
            type:'image',
            gallery:{enabled:true}
        });

        $('.profile-masonry-gallery-popup, .portfolio-gallery-popup').magnificPopup({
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


        //// Swiper JS \\\\\

        // 

        const swiperProfileGallery = new Swiper('.profile-slider-gallery', {

        // Optional parameters
        slidesPerView: 1,
        direction: 'horizontal',
        loop: true,
        mousewheel: true,
        // If we need pagination
        // pagination: {
        //   el: '.swiper-pagination',
        //   clickable: true,
        // }

        // Navigation arrows
        // navigation: {
        // nextEl: '.swiper-button-next',
        // prevEl: '.swiper-button-prev',
        // },

        // And if we need scrollbar
        scrollbar: {
          el: '.swiper-scrollbar',
        }
        // breakpoints: {
        // 640: {
        //   slidesPerView: 1,
        //   spaceBetween: 20,
        // },
        // 768: {
        //   slidesPerView: 1,
        //   spaceBetween: 40,
        // },
        // 1024: {
        //   slidesPerView: 1,
        //   spaceBetween: 50,
        // },
        // }
        });

        const swiperTestimonial = new Swiper('#testimonial-carousel', {

        // Optional parameters
        slidesPerView: 1,
        direction: 'horizontal',
        loop: true,
        mousewheel: true,
        // If we need pagination
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        }

        // Navigation arrows
        // navigation: {
        // nextEl: '.swiper-button-next',
        // prevEl: '.swiper-button-prev',
        // },

        // And if we need scrollbar
        // scrollbar: {
        //   el: '.swiper-scrollbar',
        // },
        // breakpoints: {
        // 640: {
        //   slidesPerView: 1,
        //   spaceBetween: 20,
        // },
        // 768: {
        //   slidesPerView: 1,
        //   spaceBetween: 40,
        // },
        // 1024: {
        //   slidesPerView: 1,
        //   spaceBetween: 50,
        // },
        // }
        });



    // });


    // $(document).ready(function() {
        
         //// Owl Carousel \\\\ 

        // Testimonial Carousel
        
        // var owlTesti = $('#testimonial-carousel');
        //     owlTesti.owlCarousel({
        //         items: 1,
        //         margin: 0,
        //         autoHeight: false,
        //         rewind:true,
        //         autoplay : true,
        //         autoplayTimeout: 2500,
        //         autoplayHoverPause: true,
        //         dots: true
        //     });


        //  Blog Carousel

        // var owlBlog = $('#post-carousel-blog');
        //       owlBlog.owlCarousel({
        //         items:   3,
        //         responsive:{
        //             0:{
        //                 items:1
        //             },
        //             600:{
        //                 items:2
        //             },
        //             1000:{
        //                 items:3
        //             }
        //         },
        //         margin: 4,
        //         rewind:false,
        //         autoHeight: false,
        //         autoplay : true,
        //         autoplayTimeout: 2500,
        //         autoplayHoverPause: true,
        //         paginationSpeed: 400,
        //         navigation: true,
        //         pagination: false,
        //         nav: true,
        //         navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
        //         dots: false
        //       });


        // Portfolio Carousel

        // var owlFolio = $('#carousel-portfolio');
        //       owlFolio.owlCarousel({
        //         items:   4,
        //         responsive:{
        //             0:{
        //                 items: 1
        //             },
        //             400: {
        //                 items: 2
        //             },
        //             600:{
        //                 items: 3
        //             },
        //             1000:{
        //                 items: 4
        //             }
        //         },
        //         margin: 8,
        //         rewind: false,
        //         autoHeight: false,
        //         autoplay : true,
        //         autoplayTimeout: 2500,
        //         autoplayHoverPause: true,
        //         paginationSpeed: 400,
        //         navigation: true,
        //         pagination: false,
        //         nav: true,
        //         navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
        //         dots: false
        //       });        
    });

});

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
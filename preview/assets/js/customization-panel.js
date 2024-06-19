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


        const body = document.querySelector("body");
        const element = document.body
        const colorDefault = document.getElementById("defaultBtn");
        const colorRed = document.getElementById("redBtn");
        const colorGreen = document.getElementById("greenBtn");
        const colorBlue = document.getElementById("blueBtn");
        const toggleTheme = document.querySelector('.background-color-switch input[type="checkbox"]');
        const currentTheme = localStorage.getItem('theme');
        const toggleDirection = document.querySelector('.text-direction-switch input[type="checkbox"]');
        const currentDirection = localStorage.getItem('direction');    


        // Template Control Panel
        templateControlPanel();
        function templateControlPanel() {
            $('.control-panel-button').on('click', function(event) {
                event.preventDefault();
                $('.template-control-panel').addClass('open');
            });
            $('.panel-close-button').on('click', function(event) {
                $('.template-control-panel').removeClass('open');
            });
        }


        // Accent Color Switcher
        colorDefault.addEventListener("click", switchDefault);
        colorRed.addEventListener("click", switchRed);
        colorGreen.addEventListener("click", switchGreen);
        colorBlue.addEventListener("click", switchBlue);
        function switchDefault() {
            localStorage.setItem("colorCode", "accent-color-default");
            body.classList.add("accent-color-default");
            body.classList.remove("accent-color-red");
            body.classList.remove("accent-color-green");
            body.classList.remove("accent-color-blue");
            colorDefault.classList.add("active");
            colorRed.classList.remove("active");
            colorGreen.classList.remove("active");
            colorBlue.classList.remove("active");
        }
        function switchRed() {
            localStorage.setItem("colorCode", "accent-color-red");
            body.classList.add("accent-color-red");
            body.classList.remove("accent-color-default");
            body.classList.remove("accent-color-green");
            body.classList.remove("accent-color-blue");
            colorDefault.classList.remove("active");
            colorRed.classList.add("active");
            colorGreen.classList.remove("active");
            colorBlue.classList.remove("active");
        }
        function switchGreen() {
            localStorage.setItem("colorCode", "accent-color-green");
            body.classList.add("accent-color-green");
            body.classList.remove("accent-color-default");
            body.classList.remove("accent-color-red");
            body.classList.remove("accent-color-blue");
            colorDefault.classList.remove("active");
            colorRed.classList.remove("active");
            colorGreen.classList.add("active");
            colorBlue.classList.remove("active");
        }
        function switchBlue() {
            localStorage.setItem("colorCode", "accent-color-blue");
            body.classList.add("accent-color-blue");
            body.classList.remove("accent-color-default");
            body.classList.remove("accent-color-red");
            body.classList.remove("accent-color-green");
            colorDefault.classList.remove("active");
            colorRed.classList.remove("active");
            colorGreen.classList.remove("active");
            colorBlue.classList.add("active");
        }
        function setStyle() {
            const currentColor = localStorage.getItem("colorCode");
            if (currentColor === null) {
              return;
            }
            if (currentColor === "accent-color-default") {
                switchDefault();
            } else if (currentColor === "accent-color-red") {
                switchRed();
            } else if (currentColor === "accent-color-green") {
                switchGreen();
            } else if (currentColor === "accent-color-blue") {
                switchBlue();
            }
        }
        setStyle();

        
        // Background Switcher
        if (currentTheme) {
            document.documentElement.setAttribute('data-theme', currentTheme);
            if (currentTheme === 'dark') {
                toggleTheme.checked = true;
            }
            if (localStorage.theme === 'dark') {
                element.classList.toggle('dark-style')
            }
        }
        function switchTheme(e) {
            if (e.target.checked) {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                element.classList.toggle('dark-style')
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                element.classList.toggle('dark-style')
            }
        }
        toggleTheme.addEventListener('change', switchTheme, false);


        // RTL Switcher
        if (currentDirection) {
            document.documentElement.setAttribute('data-direction', currentDirection);
            if (currentDirection === 'rtl') {
                toggleDirection.checked = true;
            }
            if (localStorage.direction === 'rtl') {
                element.classList.toggle('rtl-direction')
            }
        }
        function switchDirection(e) {
            if (e.target.checked) {
                document.documentElement.setAttribute('data-direction', 'rtl');
                localStorage.setItem('direction', 'rtl');
                element.classList.toggle('rtl-direction')
            } else {
                document.documentElement.setAttribute('data-direction', 'ltr');
                localStorage.setItem('direction', 'ltr');
                element.classList.toggle('rtl-direction')
            }
        }
        toggleDirection.addEventListener('change', switchDirection, false);
    });
});
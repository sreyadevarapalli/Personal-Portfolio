/* =====================================================
   SCRIPT.JS
   Main Portfolio Script
   Author : Sreya Devarapalli
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       ELEMENTS
    ========================================== */

    const loader = document.getElementById("loader");

    const progressBar = document.getElementById("progress-bar");

    const backToTop = document.getElementById("backToTop");

    const header = document.querySelector("header");

    const hamburger = document.getElementById("hamburger");

    const navMenu = document.getElementById("nav-menu");

    const navLinks = document.querySelectorAll(".nav-link");

    const sections = document.querySelectorAll("main section");

    /* ==========================================
       LOADER
    ========================================== */

    window.addEventListener("load", () => {

        if (!loader) return;

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

        loader.style.transition = "all .5s ease";

    });

    /* ==========================================
       MOBILE MENU
    ========================================== */

    if (hamburger && navMenu) {

        hamburger.addEventListener("click", () => {

            hamburger.classList.toggle("active");

            navMenu.classList.toggle("show");

        });

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                hamburger.classList.remove("active");

                navMenu.classList.remove("show");

            });

        });

    }

    /* ==========================================
       SCROLL EVENTS
    ========================================== */

    window.addEventListener("scroll", () => {

        const scrollTop = window.scrollY;

        /* Sticky Header */

        if (scrollTop > 80) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

        /* Back To Top */

        if (scrollTop > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

        /* Progress Bar */

        const totalHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress = (scrollTop / totalHeight) * 100;

        progressBar.style.width = progress + "%";

        /* Active Navigation */

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if (scrollTop >= sectionTop) {

                currentSection = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    });

    /* ==========================================
       BACK TO TOP
    ========================================== */

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    /* ==========================================
       SMOOTH ANCHOR SCROLL
    ========================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });

    /* ==========================================
       AOS INITIALIZATION
    ========================================== */

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 900,

            easing: "ease-in-out",

            once: true,

            offset: 100

        });

    }

});
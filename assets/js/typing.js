/* =====================================================
   TYPING.JS
   Hero Typing Animation
   Author : Sreya Devarapalli
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const typingElement = document.getElementById("typing-text");

    if (!typingElement) return;

    const roles = [

        "Software Developer",

        "Java Developer",

        "Python Developer",

        "Full Stack Developer",

        "AI & Generative AI Enthusiast"

    ];

    let roleIndex = 0;

    let charIndex = 0;

    let isDeleting = false;

    const typingSpeed = 100;

    const deletingSpeed = 50;

    const pauseTime = 1800;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (!isDeleting) {

            typingElement.textContent =
                currentRole.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentRole.length) {

                isDeleting = true;

                setTimeout(typeEffect, pauseTime);

                return;
            }

        } else {

            typingElement.textContent =
                currentRole.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                isDeleting = false;

                roleIndex++;

                if (roleIndex >= roles.length) {

                    roleIndex = 0;

                }

            }

        }

        setTimeout(

            typeEffect,

            isDeleting ? deletingSpeed : typingSpeed

        );

    }

    typeEffect();

});
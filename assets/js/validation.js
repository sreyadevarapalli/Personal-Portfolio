/* =====================================================
   VALIDATION.JS
   Contact Form Validation
   Author : Sreya Devarapalli
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contact-form");

    if (!contactForm) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    function showError(input, message) {

        input.style.borderColor = "#EF4444";
        input.setCustomValidity(message);
        input.reportValidity();

    }

    function clearError(input) {

        input.style.borderColor = "";
        input.setCustomValidity("");

    }

    function validateEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    }

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let isValid = true;

        clearError(nameInput);
        clearError(emailInput);
        clearError(subjectInput);
        clearError(messageInput);

        if (nameInput.value.trim() === "") {

            showError(nameInput, "Please enter your name.");
            isValid = false;

        }

        if (emailInput.value.trim() === "") {

            showError(emailInput, "Please enter your email.");
            isValid = false;

        } else if (!validateEmail(emailInput.value.trim())) {

            showError(emailInput, "Please enter a valid email address.");
            isValid = false;

        }

        if (subjectInput.value.trim() === "") {

            showError(subjectInput, "Please enter a subject.");
            isValid = false;

        }

        if (messageInput.value.trim() === "") {

            showError(messageInput, "Please enter your message.");
            isValid = false;

        }

        if (isValid) {

            alert("Thank you! Your message has been validated successfully.");

            contactForm.reset();

        }

    });

    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {

        input.addEventListener("input", () => {

            clearError(input);

        });

    });

});
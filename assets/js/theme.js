/* =====================================================
   THEME.JS
   Dark / Light Theme Toggle
   Author: Sreya Devarapalli
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    const body = document.body;
    const themeIcon = themeToggleBtn.querySelector("i");

    const STORAGE_KEY = "portfolio-theme";

    /**
     * Apply Theme
     */
    function applyTheme(theme) {

        if (theme === "light") {

            body.classList.add("light-theme");

            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");

        } else {

            body.classList.remove("light-theme");

            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");

        }

        localStorage.setItem(STORAGE_KEY, theme);

    }

    /**
     * Load Saved Theme
     */

    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme) {

        applyTheme(savedTheme);

    } else {

        // Detect system preference

        const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

        applyTheme(prefersLight ? "light" : "dark");

    }

    /**
     * Toggle Theme
     */

    themeToggleBtn.addEventListener("click", () => {

        const isLight = body.classList.contains("light-theme");

        applyTheme(isLight ? "dark" : "light");

    });

    /**
     * Update Theme if System Preference Changes
     * (only when user hasn't explicitly saved one)
     */

    window.matchMedia("(prefers-color-scheme: light)")
        .addEventListener("change", (event) => {

            const manuallyChosen = localStorage.getItem(STORAGE_KEY);

            if (!manuallyChosen) {

                applyTheme(event.matches ? "light" : "dark");

            }

        });

});
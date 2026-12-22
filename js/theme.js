
/* ========================================
   FocusFlow Theme Manager
======================================== */

import {
    loadThemeData,
    saveThemeData
} from "./storage.js";


// Detect system theme

export function getSystemTheme() {

    const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    return prefersDark ? "dark" : "light";
}


// Get initial theme

export function getInitialTheme() {

    const savedTheme = loadThemeData();

    return savedTheme ?? getSystemTheme();
}


// Apply selected theme

export function applyTheme(theme) {

    const isDark = theme === "dark";

    document.documentElement.classList.toggle(
        "dark-mode",
        isDark
    );
}


// Toggle between themes

export function toggleTheme(currentTheme) {

    const newTheme =
        currentTheme === "dark"
            ? "light"
            : "dark";

    applyTheme(newTheme);

    saveThemeData(newTheme);

    return newTheme;
}

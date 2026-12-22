
import { test } from "node:test";

import assert from "node:assert/strict";

import {
    applyTheme,
    getInitialTheme,
    getSystemTheme,
    toggleTheme
} from "../js/theme.js";

import {
    loadThemeData,
    saveThemeData
} from "../js/storage.js";

import {
    createMockStorage,
    mockGlobal
} from "./helpers.js";


// Simulate browser environment

function setupBrowser(t, prefersDark = false) {

    const storage = createMockStorage();

    const classes = new Set();

    mockGlobal(t, "localStorage", storage);

    mockGlobal(t, "window", {

        matchMedia() {

            return {
                matches: prefersDark
            };

        }

    });

    mockGlobal(t, "document", {

        documentElement: {

            classList: {

                toggle(name, force) {

                    if (force) {

                        classes.add(name);

                    } else {

                        classes.delete(name);

                    }

                    return force;
                }

            }

        }

    });

    return {
        storage,
        classes
    };
}


// System preference

test("Detects the system color scheme", (t) => {

    setupBrowser(t, true);

    assert.equal(getSystemTheme(), "dark");

});


// Saved preference

test("Saved theme overrides system preference", (t) => {

    setupBrowser(t, true);

    saveThemeData("light");

    assert.equal(getInitialTheme(), "light");

});


// Fallback

test("Uses system theme when preference is missing or invalid", (t) => {

    const { storage } = setupBrowser(t, false);

    assert.equal(getInitialTheme(), "light");

    storage.setItem(
        "focusflow_theme",
        JSON.stringify("invalid-theme")
    );

    assert.equal(getInitialTheme(), "light");

});


// Apply theme

test("Applies and removes the dark mode class", (t) => {

    const { classes } = setupBrowser(t);

    applyTheme("dark");

    assert.equal(classes.has("dark-mode"), true);

    applyTheme("light");

    assert.equal(classes.has("dark-mode"), false);

});


// Theme persistence

test("Toggles and persists the selected theme", (t) => {

    const { classes } = setupBrowser(t);

    const darkTheme = toggleTheme("light");

    assert.equal(darkTheme, "dark");
    assert.equal(loadThemeData(), "dark");
    assert.equal(classes.has("dark-mode"), true);

    const lightTheme = toggleTheme("dark");

    assert.equal(lightTheme, "light");
    assert.equal(loadThemeData(), "light");
    assert.equal(classes.has("dark-mode"), false);

});

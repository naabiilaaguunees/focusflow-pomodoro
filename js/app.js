
/* ========================================
   FocusFlow Application
======================================== */

import {
    DEFAULT_DURATIONS,
    formatTime,
    minutesToSeconds
} from "./timer.js";

// Application state
let currentMode = "focus";

let remainingSeconds = minutesToSeconds(
    DEFAULT_DURATIONS[currentMode]
);

// DOM elements
const timerDisplay = document.getElementById("timer");

// Initialize application
function initializeApp() {

    timerDisplay.textContent = formatTime(remainingSeconds);

    console.log("FocusFlow initialized successfully!");

    console.log("Current mode:", currentMode);

    console.log("Remaining seconds:", remainingSeconds);

    console.log("Formatted time:", formatTime(remainingSeconds));
}

initializeApp();


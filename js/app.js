
/* ========================================
   FocusFlow Application
======================================== */

import {
    calculateRemainingSeconds,
    DEFAULT_DURATIONS,
    formatTime,
    minutesToSeconds
} from "./timer.js";


// Application state

let currentMode = "focus";

let remainingSeconds = minutesToSeconds(
    DEFAULT_DURATIONS[currentMode]
);

let isRunning = false;

let intervalId = null;

let endTime = null;


// DOM elements

const timerDisplay = document.getElementById("timer");

const startButton = document.getElementById("start-btn");

const pauseButton = document.getElementById("pause-btn");

const resetButton = document.getElementById("reset-btn");


// Update timer display

function updateDisplay() {

    timerDisplay.textContent = formatTime(remainingSeconds);

}

function updateControls() {

    startButton.disabled =
        isRunning || remainingSeconds === 0;

    pauseButton.disabled = !isRunning;

    if (!isRunning &&
        remainingSeconds > 0 &&
        remainingSeconds < minutesToSeconds(
            DEFAULT_DURATIONS[currentMode]
        )) {

        startButton.textContent = "Resume";

    } else {

        startButton.textContent = "Start";

    }
}

function stopInterval() {

    clearInterval(intervalId);

    intervalId = null;

    endTime = null;

    isRunning = false;
}

// Start timer
function startTimer() {

    if (isRunning || remainingSeconds === 0) {
        return;
    }

    isRunning = true;

    endTime = Date.now() + remainingSeconds * 1000;

    intervalId = setInterval(updateTimer, 1000);

    updateControls();

    console.log("Timer started!");
}


// Update countdown

function updateTimer() {

    remainingSeconds = calculateRemainingSeconds(
        endTime,
        Date.now()
    );

    updateDisplay();

    if (remainingSeconds === 0) {
        finishTimer();
    }

}

function pauseTimer() {

    if (!isRunning) {
        return;
    }

    updateTimer();

    if (!isRunning) {
        return;
    }

    stopInterval();

    updateControls();

    console.log("Timer paused!");
}

function resetTimer() {

    stopInterval();

    remainingSeconds = minutesToSeconds(
        DEFAULT_DURATIONS[currentMode]
    );

    updateDisplay();

    updateControls();

    console.log("Timer reset!");
}

// Finish timer

function finishTimer() {

    stopInterval();

    updateControls();

    console.log("Session completed!");
}


// Initialize application

function initializeApp() {

    updateDisplay();

    updateControls();

    startButton.addEventListener("click", startTimer);

    pauseButton.addEventListener("click", pauseTimer);

    resetButton.addEventListener("click", resetTimer);

    console.log("FocusFlow initialized successfully!");
}

initializeApp();

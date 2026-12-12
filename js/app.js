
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


// Update timer display

function updateDisplay() {

    timerDisplay.textContent = formatTime(remainingSeconds);

}


// Start timer

function startTimer() {

    if (isRunning || remainingSeconds === 0) {
        return;
    }

    isRunning = true;

    startButton.disabled = true;

    endTime = Date.now() + remainingSeconds * 1000;

    intervalId = setInterval(updateTimer, 1000);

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


// Finish timer

function finishTimer() {

    clearInterval(intervalId);

    intervalId = null;

    endTime = null;

    isRunning = false;

    startButton.disabled = true;

    console.log("Session completed!");

}


// Initialize application

function initializeApp() {

    updateDisplay();

    startButton.addEventListener("click", startTimer);

    console.log("FocusFlow initialized successfully!");

}

initializeApp();

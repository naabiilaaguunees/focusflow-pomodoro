
/* ========================================
   FocusFlow Application
======================================== */

import {
    calculateProgress,
    calculateRemainingSeconds,
    DEFAULT_DURATIONS,
    formatTime,
    getNextMode,
    minutesToSeconds
} from "./timer.js";

import {
    initializeAudio,
    playCompletionSound
} from "./audio.js";

const MODE_LABELS = Object.freeze({
    focus: "Time to focus",
    "short-break": "Take a short break",
    "long-break": "Time to recharge"
});

// Application state

let currentMode = "focus";

let remainingSeconds = minutesToSeconds(
    DEFAULT_DURATIONS[currentMode]
);

let isRunning = false;

let intervalId = null;

let endTime = null;

let completedFocusSessions = 0;


// DOM elements

const timerDisplay = document.getElementById("timer");

const startButton = document.getElementById("start-btn");

const pauseButton = document.getElementById("pause-btn");

const resetButton = document.getElementById("reset-btn");

const modeButtons = document.querySelectorAll(".mode-btn");

const timerLabel = document.getElementById("timer-label");

const progressCircle = document.getElementById("progress-circle");

const radius = Number(progressCircle.getAttribute("r"));

const circumference = 2 * Math.PI * radius;

const sessionMessage =
    document.getElementById("session-message");


// Update timer display

function updateDisplay() {

    timerDisplay.textContent = formatTime(remainingSeconds);

    updateProgress();
}


function updateProgress() {

    const totalSeconds = minutesToSeconds(
        DEFAULT_DURATIONS[currentMode]
    );

    const progress = calculateProgress(
        remainingSeconds,
        totalSeconds
    );

    const offset = circumference * (1 - progress);

    progressCircle.style.strokeDasharray =
        `${circumference} ${circumference}`;

    progressCircle.style.strokeDashoffset = offset;

    progressCircle.style.opacity = progress === 0 ? "0" : "1";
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

function updateModeUI() {

    modeButtons.forEach((button) => {

        const isActive = button.dataset.mode === currentMode;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", String(isActive));

    });

    timerLabel.textContent = MODE_LABELS[currentMode];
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

    initializeAudio();

    isRunning = true;

    endTime = Date.now() + remainingSeconds * 1000;

    intervalId = setInterval(updateTimer, 1000);

    updateControls();

    sessionMessage.textContent =
        currentMode === "focus"
            ? "You've got this. Stay focused!"
            : "Relax and recharge.";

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

    sessionMessage.textContent =
        "Small steps, big progress.";

    console.log("Timer reset!");
}

function changeMode(newMode) {

    if (!Object.hasOwn(DEFAULT_DURATIONS, newMode)) {
        return;
    }

    if (newMode === currentMode) {
        return;
    }

    currentMode = newMode;

    resetTimer();

    updateModeUI();

    console.log("Mode changed:", currentMode);
}

// Finish timer


function finishTimer() {

    stopInterval();

    const finishedMode = currentMode;

    if (finishedMode === "focus") {

        completedFocusSessions++;

    }

    playCompletionSound();

    console.log("Session completed!");

    console.log(
        "Completed focus sessions:",
        completedFocusSessions
    );

    const nextMode = getNextMode(
        finishedMode,
        completedFocusSessions
    );

    changeMode(nextMode);

    if (finishedMode === "focus") {

        sessionMessage.textContent =
            "Great job! Time for a well-deserved break.";

    } else {

        sessionMessage.textContent =
            "Break completed! Ready to focus again?";

    }
}

// Initialize application

function initializeApp() {

    updateDisplay();

    updateControls();

    updateModeUI();

    startButton.addEventListener("click", startTimer);

    pauseButton.addEventListener("click", pauseTimer);

    resetButton.addEventListener("click", resetTimer);

    modeButtons.forEach((button) => {

        button.addEventListener("click", () => {

            changeMode(button.dataset.mode);

        });

    });

    console.log("FocusFlow initialized successfully!");
}

initializeApp();

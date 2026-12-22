
/* ========================================
   FocusFlow Application
======================================== */

import {
    calculateProgress,
    calculateRemainingSeconds,
    DEFAULT_DURATIONS,
    formatTime,
    getNextMode,
    minutesToSeconds,
    validateDurations,
} from "./timer.js";

import {
    initializeAudio,
    playCompletionSound
} from "./audio.js";

import {
    calculateDailyProgress,
    createDailyStats,
    DAILY_GOAL,
    getTodayDate,
    isDailyGoalAchieved,
    recordFocusSession,
} from "./stats.js";

import {
    loadCycleData,
    loadSettingsData,
    loadStatsData,
    loadThemeData,
    saveCycleData,
    saveSettingsData,
    saveStatsData
} from "./storage.js";

import {
    applyTheme,
    getInitialTheme,
    getSystemTheme,
    toggleTheme
} from "./theme.js";



const MODE_LABELS = Object.freeze({
    focus: "Time to focus",
    "short-break": "Take a short break",
    "long-break": "Time to recharge"
});

// Application state

let durations = loadSettingsData();

let currentMode = "focus";

let remainingSeconds = minutesToSeconds(
    durations[currentMode]
);

let isRunning = false;

let intervalId = null;

let endTime = null;

let completedFocusSessions = loadCycleData();

let dailyStats = loadStatsData();

let currentTheme = getInitialTheme();

let hasManualThemePreference =
    loadThemeData() !== null;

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

const settingsButton =
    document.getElementById("settings-btn");

const settingsDialog =
    document.getElementById("settings-dialog");

const settingsForm =
    document.getElementById("settings-form");

const focusInput =
    document.getElementById("focus-duration");

const shortBreakInput =
    document.getElementById("short-break-duration");

const longBreakInput =
    document.getElementById("long-break-duration");

const cancelSettingsButton =
    document.getElementById("cancel-settings");

const settingsError =
    document.getElementById("settings-error");

const completedSessionsDisplay =
    document.getElementById("completed-sessions");

const totalFocusTimeDisplay =
    document.getElementById("total-focus-time");

const dailyGoalDisplay =
    document.getElementById("daily-goal");

const dailyProgressPercentage =
    document.getElementById("daily-progress-percentage");

const dailyProgressTrack =
    document.getElementById("daily-progress-track");

const dailyProgressFill =
    document.getElementById("daily-progress-fill");

const dailyGoalMessage =
    document.getElementById("daily-goal-message");

const themeButton =
    document.getElementById("theme-btn");


// Update timer display

function updateDisplay() {

    timerDisplay.textContent = formatTime(remainingSeconds);

    updateProgress();
}


function updateProgress() {

    const totalSeconds = minutesToSeconds(
        durations[currentMode]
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
            durations[currentMode]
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
        durations[currentMode]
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

    saveCycleData(completedFocusSessions);

    registerCompletedFocusSession();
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



function openSettings() {

    focusInput.value = durations.focus;

    shortBreakInput.value =
        durations["short-break"];

    longBreakInput.value =
        durations["long-break"];

    settingsError.textContent = "";

    settingsError.hidden = true;

    settingsDialog.showModal();
}

function closeSettings() {

    settingsDialog.close();
}



function saveSettings(event) {

    event.preventDefault();

    const newDurations = {
        focus: focusInput.valueAsNumber,

        "short-break":
            shortBreakInput.valueAsNumber,

        "long-break":
            longBreakInput.valueAsNumber
    };


    if (!validateDurations(newDurations)) {

        settingsError.textContent =
            "Please enter whole numbers: Focus (1-120), " +
            "Short Break and Long Break (1-60).";

        settingsError.hidden = false;

        return;
    }


    const hasChanges =
        newDurations.focus !== durations.focus ||

        newDurations["short-break"] !==
            durations["short-break"] ||

        newDurations["long-break"] !==
            durations["long-break"];


    if (hasChanges) {

        durations = { ...newDurations };

        resetTimer();
    }


    const wasSaved = saveSettingsData(durations);


    settingsError.hidden = true;

    closeSettings();


    sessionMessage.textContent = wasSaved

        ? "Settings saved successfully!"

        : "Settings applied, but could not be saved.";


    console.log("Settings updated:", durations);
}



function updateStatsUI() {

    completedSessionsDisplay.textContent =
        dailyStats.completedSessions;

    totalFocusTimeDisplay.textContent =
    `${Number(dailyStats.totalFocusMinutes.toFixed(2))} min`;

    dailyGoalDisplay.textContent =
        `${dailyStats.completedSessions}/${DAILY_GOAL}`;


    const progress = calculateDailyProgress(
        dailyStats.completedSessions
    );


    dailyProgressPercentage.textContent =
        `${progress}%`;

    dailyProgressFill.style.width =
        `${progress}%`;

    dailyProgressTrack.setAttribute(
        "aria-valuenow",
        String(progress)
    );


    const goalAchieved = isDailyGoalAchieved(
        dailyStats.completedSessions
    );


    dailyGoalMessage.classList.toggle(
        "goal-achieved",
        goalAchieved
    );


    if (goalAchieved) {

        dailyGoalMessage.textContent =
            "Great job! Daily goal achieved.";

    } else {

        const remainingSessions =
            DAILY_GOAL - dailyStats.completedSessions;

        const sessionWord =
            remainingSessions === 1
                ? "session"
                : "sessions";

        dailyGoalMessage.textContent =
            `${remainingSessions} more ${sessionWord} ` +
            "to reach your daily goal.";
    }
}

function checkDailyReset() {

    const today = getTodayDate();

    if (dailyStats.date !== today) {

        dailyStats = createDailyStats(today);

        saveStatsData(dailyStats);

        updateStatsUI();

        console.log(
            "New day. Daily statistics reset!"
        );
    }
}

function registerCompletedFocusSession() {

    checkDailyReset();

    dailyStats = recordFocusSession(
        dailyStats,
        durations.focus
    );

    saveStatsData(dailyStats);

    updateStatsUI();

    console.log("Daily statistics:", dailyStats);
}

function updateThemeUI() {

    const isDark = currentTheme === "dark";

    themeButton.textContent =
        isDark ? "Light Mode" : "Dark Mode";

    themeButton.setAttribute(
        "aria-label",
        isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
    );
}

function handleThemeToggle() {

    hasManualThemePreference = true;

    currentTheme = toggleTheme(currentTheme);

    updateThemeUI();

    console.log("Theme changed:", currentTheme);
}

function handleSystemThemeChange() {

    if (hasManualThemePreference) {
        return;
    }

    currentTheme = getSystemTheme();

    applyTheme(currentTheme);

    updateThemeUI();
}

// Initialize application

function initializeApp() {

    applyTheme(currentTheme);

    updateThemeUI();

    updateDisplay();

    updateControls();

    updateModeUI();

    checkDailyReset();

    updateStatsUI();

    saveStatsData(dailyStats);

    setInterval(checkDailyReset, 1000);

    document.addEventListener(
        "visibilitychange",
        checkDailyReset
    );


    // Timer events

    startButton.addEventListener("click", startTimer);

    pauseButton.addEventListener("click", pauseTimer);

    resetButton.addEventListener("click", resetTimer);


    // Mode events

    modeButtons.forEach((button) => {

        button.addEventListener("click", () => {

            changeMode(button.dataset.mode);

        });

    });


    // Settings events

    settingsButton.addEventListener(
        "click",
        openSettings
    );

    cancelSettingsButton.addEventListener(
        "click",
        closeSettings
    );

    settingsForm.addEventListener(
        "submit",
        saveSettings
    );


        // Theme events

    themeButton.addEventListener(
        "click",
        handleThemeToggle
    );

    window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).addEventListener(
        "change",
        handleSystemThemeChange
    );

    console.log("FocusFlow initialized successfully!");
}

initializeApp();

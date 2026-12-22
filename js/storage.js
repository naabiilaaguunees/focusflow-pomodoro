
/* ========================================
   FocusFlow Storage Manager
======================================== */

import {
    DEFAULT_DURATIONS,
    validateDurations
} from "./timer.js";

import {
    createDailyStats,
    getTodayDate
} from "./stats.js";


// Storage keys

const STORAGE_KEYS = Object.freeze({
    settings: "focusflow_settings",
    stats: "focusflow_daily_stats",
    cycle: "focusflow_cycle", 
    theme: "focusflow_theme"

});


// Save data

function saveData(key, data) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(data)
        );

        return true;

    } catch (error) {

        console.warn(
            "Unable to save data:",
            error
        );

        return false;
    }
}


// Load data

function loadData(key, fallback) {

    try {

        const storedData =
            localStorage.getItem(key);

        if (storedData === null) {
            return fallback;
        }

        return JSON.parse(storedData);

    } catch (error) {

        console.warn(
            "Unable to load data:",
            error
        );

        return fallback;
    }
}


// Save timer settings

export function saveSettingsData(durations) {

    return saveData(
        STORAGE_KEYS.settings,
        durations
    );
}


// Load timer settings

export function loadSettingsData() {

    const storedSettings = loadData(
        STORAGE_KEYS.settings,
        null
    );

    if (storedSettings &&
        typeof storedSettings === "object" &&
        validateDurations(storedSettings)) {

        return {
            focus: storedSettings.focus,

            "short-break":
                storedSettings["short-break"],

            "long-break":
                storedSettings["long-break"]
        };
    }

    return { ...DEFAULT_DURATIONS };
}


// Save daily statistics

export function saveStatsData(stats) {

    return saveData(
        STORAGE_KEYS.stats,
        stats
    );
}


// Load daily statistics

export function loadStatsData() {

    const storedStats = loadData(
        STORAGE_KEYS.stats,
        null
    );

    if (storedStats &&
        typeof storedStats === "object" &&

        storedStats.date === getTodayDate() &&

        Number.isSafeInteger(
            storedStats.completedSessions
        ) &&

        storedStats.completedSessions >= 0 &&

        Number.isFinite(
            storedStats.totalFocusMinutes
        ) &&

        storedStats.totalFocusMinutes >= 0) {

        return storedStats;
    }

    return createDailyStats();
}


// Save Pomodoro cycle

export function saveCycleData(completedSessions) {

    return saveData(
        STORAGE_KEYS.cycle,
        completedSessions
    );
}


// Load Pomodoro cycle

export function loadCycleData() {

    const storedCycle = loadData(
        STORAGE_KEYS.cycle,
        0
    );

    if (Number.isSafeInteger(storedCycle) &&
        storedCycle >= 0) {

        return storedCycle;
    }

    return 0;
}



// Save application theme

export function saveThemeData(theme) {

    if (theme !== "light" && theme !== "dark") {
        return false;
    }

    return saveData(
        STORAGE_KEYS.theme,
        theme
    );
}


// Load application theme

export function loadThemeData() {

    const storedTheme = loadData(
        STORAGE_KEYS.theme,
        null
    );

    if (storedTheme === "light" ||
        storedTheme === "dark") {

        return storedTheme;
    }

    return null;
}

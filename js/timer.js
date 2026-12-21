
/* ========================================
   Timer Utilities
======================================== */

export const DEFAULT_DURATIONS = Object.freeze({
    focus: 25,
    "short-break": 5,
    "long-break": 15
});

export function minutesToSeconds(minutes) {
    return minutes * 60;
}

export function formatTime(totalSeconds) {

    const minutes = Math.floor(totalSeconds / 60);

    const seconds = totalSeconds % 60;

    const formattedMinutes = String(minutes).padStart(2, "0");

    const formattedSeconds = String(seconds).padStart(2, "0");

    return `${formattedMinutes}:${formattedSeconds}`;
}


export function calculateRemainingSeconds(endTime, currentTime) {

    const difference = endTime - currentTime;

    return Math.max(0, Math.ceil(difference / 1000));
}


export function calculateProgress(remainingSeconds, totalSeconds) {

    if (totalSeconds <= 0) {
        return 0;
    }

    const progress = remainingSeconds / totalSeconds;

    return Math.min(1, Math.max(0, progress));
}


export function getNextMode(currentMode, completedSessions) {

    if (currentMode === "focus") {

        if (completedSessions > 0 &&
            completedSessions % 4 === 0) {

            return "long-break";
        }

        return "short-break";
    }

    return "focus";
}


export function isValidDuration(value, min, max) {

    return Number.isInteger(value) &&
           value >= min &&
           value <= max;
}


export function validateDurations(durations) {

    return isValidDuration(
        durations.focus, 1, 120
    ) &&

    isValidDuration(
        durations["short-break"], 1, 60
    ) &&

    isValidDuration(
        durations["long-break"], 1, 60
    );
}

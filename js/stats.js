
/* ========================================
   FocusFlow Productivity Statistics
======================================== */

export const DAILY_GOAL = 4;


// Get current local date

export function getTodayDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Create empty daily statistics

export function createDailyStats(
    date = getTodayDate()
) {

    return {
        date: date,
        completedSessions: 0,
        totalFocusMinutes: 0
    };
}


// Register a completed focus session

export function recordFocusSession(stats, duration) {

    return {
        ...stats,

        completedSessions:
            stats.completedSessions + 1,

        totalFocusMinutes:
            stats.totalFocusMinutes + duration
    };
}


// Calculate daily goal progress

export function calculateDailyProgress(completedSessions) {

    return Math.min(
        100,
        Math.max(
            0,
            (completedSessions / DAILY_GOAL) * 100
        )
    );
}


// Check if daily goal was achieved

export function isDailyGoalAchieved(completedSessions) {

    return completedSessions >= DAILY_GOAL;
}

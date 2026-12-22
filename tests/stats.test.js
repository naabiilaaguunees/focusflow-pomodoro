
import { test } from "node:test";

import assert from "node:assert/strict";

import {
    calculateDailyProgress,
    createDailyStats,
    DAILY_GOAL,
    getTodayDate,
    isDailyGoalAchieved,
    recordFocusSession
} from "../js/stats.js";


// Initial statistics

test("Creates empty daily statistics", () => {

    const stats = createDailyStats("2026-12-22");

    assert.deepEqual(stats, {
        date: "2026-12-22",
        completedSessions: 0,
        totalFocusMinutes: 0
    });

});


// Local date

test("Returns the current local date in ISO format", () => {

    const date = getTodayDate();

    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);

    const today = new Date();

    const [year, month, day] = date.split("-").map(Number);

    assert.equal(year, today.getFullYear());
    assert.equal(month, today.getMonth() + 1);
    assert.equal(day, today.getDate());

});


// Session recording

test("Records a completed focus session", () => {

    const stats = createDailyStats();

    const result = recordFocusSession(stats, 25);

    assert.equal(result.completedSessions, 1);
    assert.equal(result.totalFocusMinutes, 25);

});


test("Accumulates custom durations without mutating input", () => {

    const original = createDailyStats();

    const first = recordFocusSession(original, 25);

    const second = recordFocusSession(first, 45);

    assert.equal(second.completedSessions, 2);
    assert.equal(second.totalFocusMinutes, 70);

    assert.equal(original.completedSessions, 0);
    assert.equal(original.totalFocusMinutes, 0);

    assert.equal(first.completedSessions, 1);
    assert.equal(first.totalFocusMinutes, 25);

});


// Daily progress

test("Calculates daily goal progress correctly", () => {

    assert.equal(DAILY_GOAL, 4);

    assert.equal(calculateDailyProgress(0), 0);
    assert.equal(calculateDailyProgress(1), 25);
    assert.equal(calculateDailyProgress(2), 50);
    assert.equal(calculateDailyProgress(3), 75);
    assert.equal(calculateDailyProgress(4), 100);
    assert.equal(calculateDailyProgress(5), 100);
    assert.equal(calculateDailyProgress(-1), 0);

});


test("Detects when the daily goal is achieved", () => {

    assert.equal(isDailyGoalAchieved(0), false);
    assert.equal(isDailyGoalAchieved(3), false);
    assert.equal(isDailyGoalAchieved(4), true);
    assert.equal(isDailyGoalAchieved(5), true);

});

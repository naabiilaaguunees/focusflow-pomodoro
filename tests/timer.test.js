
import { test } from "node:test";

import assert from "node:assert/strict";

import {
    calculateProgress,
    calculateRemainingSeconds,
    DEFAULT_DURATIONS,
    formatTime,
    getNextMode,
    isValidDuration,
    minutesToSeconds,
    validateDurations
} from "../js/timer.js";


// Default settings

test("Default timer durations are correct", () => {

    assert.deepEqual(DEFAULT_DURATIONS, {
        focus: 25,
        "short-break": 5,
        "long-break": 15
    });

});


// Time conversion

test("Converts minutes to seconds", () => {

    assert.equal(minutesToSeconds(25), 1500);
    assert.equal(minutesToSeconds(5), 300);
    assert.equal(minutesToSeconds(0), 0);

});


// Time formatting

test("Formats remaining seconds correctly", () => {

    assert.equal(formatTime(1500), "25:00");
    assert.equal(formatTime(125), "02:05");
    assert.equal(formatTime(59), "00:59");
    assert.equal(formatTime(60), "01:00");
    assert.equal(formatTime(0), "00:00");

});


// Countdown calculation

test("Calculates remaining seconds from timestamps", () => {

    assert.equal(
        calculateRemainingSeconds(10000, 5000),
        5
    );

    assert.equal(
        calculateRemainingSeconds(10000, 5500),
        5
    );

});


test("Remaining seconds never become negative", () => {

    assert.equal(
        calculateRemainingSeconds(10000, 11000),
        0
    );

    assert.equal(
        calculateRemainingSeconds(10000, 10000),
        0
    );

});


// Circular progress

test("Calculates timer progress correctly", () => {

    assert.equal(calculateProgress(1500, 1500), 1);
    assert.equal(calculateProgress(750, 1500), 0.5);
    assert.equal(calculateProgress(0, 1500), 0);

});


test("Keeps timer progress within valid limits", () => {

    assert.equal(calculateProgress(2000, 1500), 1);
    assert.equal(calculateProgress(-10, 1500), 0);

});


test("Handles zero or negative total duration", () => {

    assert.equal(calculateProgress(10, 0), 0);
    assert.equal(calculateProgress(10, -5), 0);

});


// Pomodoro transitions

test("Focus transitions to short break", () => {

    assert.equal(getNextMode("focus", 1), "short-break");
    assert.equal(getNextMode("focus", 2), "short-break");
    assert.equal(getNextMode("focus", 3), "short-break");

});


test("Every fourth focus session prepares long break", () => {

    assert.equal(getNextMode("focus", 4), "long-break");
    assert.equal(getNextMode("focus", 8), "long-break");

});


test("Break modes transition back to focus", () => {

    assert.equal(getNextMode("short-break", 1), "focus");
    assert.equal(getNextMode("long-break", 4), "focus");

});


// Input validation

test("Accepts valid duration boundary values", () => {

    assert.equal(isValidDuration(1, 1, 120), true);
    assert.equal(isValidDuration(120, 1, 120), true);

});


test("Rejects invalid durations", () => {

    assert.equal(isValidDuration(0, 1, 120), false);
    assert.equal(isValidDuration(121, 1, 120), false);
    assert.equal(isValidDuration(-5, 1, 120), false);
    assert.equal(isValidDuration(2.5, 1, 120), false);
    assert.equal(isValidDuration("25", 1, 120), false);
    assert.equal(isValidDuration(NaN, 1, 120), false);

});


test("Validates complete timer settings", () => {

    assert.equal(validateDurations({
        focus: 45,
        "short-break": 10,
        "long-break": 20
    }), true);

    assert.equal(validateDurations({
        focus: 121,
        "short-break": 5,
        "long-break": 15
    }), false);

    assert.equal(validateDurations({
        focus: 25,
        "short-break": 61,
        "long-break": 15
    }), false);

    assert.equal(validateDurations({
        focus: 25,
        "short-break": 5,
        "long-break": 0
    }), false);

});


import { test } from "node:test";

import assert from "node:assert/strict";

import {
    loadCycleData,
    loadSettingsData,
    loadStatsData,
    saveCycleData,
    saveSettingsData,
    saveStatsData
} from "../js/storage.js";

import {
    DEFAULT_DURATIONS
} from "../js/timer.js";

import {
    createDailyStats
} from "../js/stats.js";

import {
    createMockStorage,
    mockGlobal
} from "./helpers.js";


// Prepare isolated storage for each test

function setupStorage(t) {

    const storage = createMockStorage();

    mockGlobal(t, "localStorage", storage);

    return storage;
}


// Default settings

test("Loads default settings when storage is empty", (t) => {

    setupStorage(t);

    assert.deepEqual(
        loadSettingsData(),
        DEFAULT_DURATIONS
    );

});


// Settings persistence

test("Saves and recovers custom timer settings", (t) => {

    setupStorage(t);

    const settings = {
        focus: 45,
        "short-break": 10,
        "long-break": 20
    };

    assert.equal(saveSettingsData(settings), true);

    assert.deepEqual(loadSettingsData(), settings);

});


test("Rejects invalid stored settings", (t) => {

    const storage = setupStorage(t);

    storage.setItem(
        "focusflow_settings",

        JSON.stringify({
            focus: -10,
            "short-break": 0,
            "long-break": 100
        })
    );

    assert.deepEqual(
        loadSettingsData(),
        DEFAULT_DURATIONS
    );

});


test("Recovers safely from corrupted JSON", (t) => {

    const storage = setupStorage(t);

    storage.setItem(
        "focusflow_settings",
        "INVALID DATA"
    );

    assert.deepEqual(
        loadSettingsData(),
        DEFAULT_DURATIONS
    );

});


// Statistics persistence

test("Saves and recovers today's statistics", (t) => {

    setupStorage(t);

    const stats = {
        ...createDailyStats(),
        completedSessions: 3,
        totalFocusMinutes: 95
    };

    assert.equal(saveStatsData(stats), true);

    assert.deepEqual(loadStatsData(), stats);

});


test("Rejects outdated or invalid statistics", (t) => {

    const storage = setupStorage(t);

    storage.setItem(
        "focusflow_daily_stats",

        JSON.stringify({
            date: "2000-01-01",
            completedSessions: 5,
            totalFocusMinutes: 125
        })
    );

    assert.deepEqual(
        loadStatsData(),
        createDailyStats()
    );

    storage.setItem(
        "focusflow_daily_stats",

        JSON.stringify({
            ...createDailyStats(),
            completedSessions: -5,
            totalFocusMinutes: -100
        })
    );

    assert.deepEqual(
        loadStatsData(),
        createDailyStats()
    );

});


// Cycle persistence

test("Persists cycle and rejects invalid counters", (t) => {

    const storage = setupStorage(t);

    assert.equal(loadCycleData(), 0);

    assert.equal(saveCycleData(3), true);

    assert.equal(loadCycleData(), 3);

    storage.setItem(
        "focusflow_cycle",
        JSON.stringify(-1)
    );

    assert.equal(loadCycleData(), 0);

});


// Storage failure

test("Handles unavailable storage without crashing", (t) => {

    mockGlobal(t, "localStorage", {

        setItem() {
            throw new Error("Storage unavailable");
        },

        getItem() {
            throw new Error("Storage unavailable");
        }

    });

    assert.equal(
        saveSettingsData(DEFAULT_DURATIONS),
        false
    );

    assert.deepEqual(
        loadSettingsData(),
        DEFAULT_DURATIONS
    );

});

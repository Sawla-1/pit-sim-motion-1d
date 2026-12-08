// The clock moves in steps of 1/100 s. Every time is kept in whole steps, so it is
// exact: 0.01 added 295 times gives 2.949999999999981, but clockTime gives 2.95.
export const STEPS_PER_SECOND = 100;
export const CLOCK_STEP = 1 / STEPS_PER_SECOND; // seconds

// The nearest whole step: clockTime(2.949999999999981) → 2.95
export const clockTime = (time) => Math.round(time * STEPS_PER_SECOND) / STEPS_PER_SECOND;

// The clock moves in steps of 1/100 s. Every time is kept in whole steps, so it is
// exact: 0.01 added 295 times gives 2.949999999999981, but clockTime gives 2.95.
export const STEPS_PER_SECOND = 100;
export const CLOCK_STEP = 1 / STEPS_PER_SECOND; // seconds

// The nearest whole step: clockTime(2.949999999999981) → 2.95
export const clockTime = (time) => Math.round(time * STEPS_PER_SECOND) / STEPS_PER_SECOND;

const STEPS_PER_MARK = 10; // every stop lands on a mark: one every 0.1 s

// The 0.1 s mark at or before / at or after a time (whole steps first: no float noise).
// markAtOrBefore(2.95) → 2.9   markAtOrAfter(2.95) → 3   (on a mark it stays: 3 → 3)
export const markAtOrBefore = (time) => Math.floor(Math.round(time * STEPS_PER_SECOND) / STEPS_PER_MARK) / 10;
export const markAtOrAfter = (time) => Math.ceil(Math.round(time * STEPS_PER_SECOND) / STEPS_PER_MARK) / 10;
// The nearest 0.1 s mark: nearestMark(2.96) → 3
export const nearestMark = (time) => Math.round(time * 10) / 10;

// A time for the screen, never rounded: on a mark 1 decimal ("3.0"), else 2 ("2.95", rare)
export const formatTime = (time) => {
  const steps = Math.round(time * STEPS_PER_SECOND);
  return (steps / STEPS_PER_SECOND).toFixed(steps % STEPS_PER_MARK === 0 ? 1 : 2);
};

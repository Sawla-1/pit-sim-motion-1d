import { useRef, useEffect } from "react";
import { CLOCK_STEP, clockTime, markAtOrBefore } from "../utils/clock";

// A recording stops by itself at 5 min, so recordedData can't grow without end.
// App uses it too (the ⏱ panel's "Stop at" can't go past it).
export const MAX_RECORD_TIME = 300; // seconds

// stopAt = stop on the first 0.1 s mark at or after this time (null = don't stop). The loop
// checks this with its own time, which can be a step or two ahead of what React has drawn.
export function useSimulationLoop({
  playing,
  stopAt = null,
  simulation,
  data,
  setSimulation,
  setData,
  setPlaying,
  onRecordStep,
  onPlaybackStep,
}) {
  const last = useRef(performance.now());
  // Real time that is not a whole clock step yet: it waits for the next frame.
  // It starts half full, so a frame never lands on the edge of a step: on screens where
  // one frame is a whole number of steps (50, 25, 20 Hz), tiny timing noise would
  // otherwise make frames take 1, 2, 3, 2, 1... steps, and the man would jerk.
  const saved = useRef(CLOCK_STEP / 2);

  // Always-current refs so the RAF callback reads fresh state every tick
  const simulationRef = useRef(simulation);
  simulationRef.current = simulation;
  const dataRef = useRef(data);
  dataRef.current = data;

  // Auto-pause and reset the clock when the tab is hidden, so a backgrounded
  // tab can't accumulate a huge stalled frameTime that would otherwise get
  // clamped into a single large physics jump on return.
  useEffect(() => {
    function handleVisibilityChange() {
      if (document.hidden) {
        setPlaying(false);
        last.current = performance.now();
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [setPlaying]);

  // The animation loop with a fixed clock: each frame adds the real time that went by
  // (capped, so a stalled frame can't make a huge jump) to `saved`, and time moves on
  // only in whole CLOCK_STEPs (1 or 2 per frame at 60 fps). The rest waits for the next
  // frame. So every time is exact (2.95, never 2.9517), and every device records the
  // same points.
  useEffect(() => {
    let raf;
    const MAX_FRAME_TIME = 0.1; // seconds; caps the time from a stalled frame
    const stopsHere = (time) => stopAt !== null && time >= stopAt && time === markAtOrBefore(time);

    function loop(now) {
      const frameTime = Math.min((now - last.current) / 1000, MAX_FRAME_TIME);
      last.current = now;

      if (playing) {
        let sim = simulationRef.current;
        const dat = dataRef.current;
        const added = []; // Record: the new states of this frame
        let stop = stopsHere(sim.time); // already on that mark: stop before moving on
        saved.current += frameTime;

        while (saved.current >= CLOCK_STEP && !stop) {
          saved.current -= CLOCK_STEP;
          const time = clockTime(sim.time + CLOCK_STEP);
          if (dat.selectedMode === "playback") {
            // PLAYBACK: look up the recorded state at this time (it stops at the end)
            const result = onPlaybackStep(dat, time);
            sim = result.simulation;
            stop = result.isEndOfPlayback || stopsHere(time);
          } else {
            // RECORD: onRecordStep gives the next state (the hook does not care
            // where it comes from). null = it cannot go on, so pause.
            const next = onRecordStep(sim, CLOCK_STEP);
            if (!next) {
              stop = true;
            } else {
              sim = { ...next, time }; // the exact time, without float noise
              added.push(sim);
              stop = time >= MAX_RECORD_TIME || stopsHere(time); // or the 5 min limit
            }
          }
        }

        // Update the ref right away: a slow device can run the next frame
        // before React re-renders, and it must not start from the old state.
        simulationRef.current = sim;
        setSimulation(sim);
        if (added.length > 0) {
          setData((prev) => ({
            ...prev,
            recordedData: [...prev.recordedData, ...added],
          }));
        }
        if (stop) setPlaying(false);
      } else {
        saved.current = CLOCK_STEP / 2; // paused: start half full again (see `saved`)
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // The setters never change. The two step functions are new on every render
    // of App, so this effect (and the loop) starts again each time. `last` lives
    // outside the effect, so no time is lost when it does.
  }, [playing, stopAt, setSimulation, setData, setPlaying, onRecordStep, onPlaybackStep]);
}

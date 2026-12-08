import { useEffect, useRef } from "react";
import { KAREN_TIME_PANEL, KAREN_PIN_RANGE_BUTTON } from "../styles/karenStyles";

// The ⏱ icon (a stopwatch), for the button that opens the panel
export const StopwatchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="14" r="7.5" />
    <path d="M12 10v4l2.5 2M9.5 2.5h5M12 2.5v4" />
  </svg>
);

// The ⏱ panel. Record: "Stop at __ s" (the recording stops there). Playback: "From __ to __ s"
// (only that part plays), and A → B fills them with the pin times. Props in, callbacks out:
// the text lives in App. locked = playing (the boxes can't change then).
// onConfirm (Enter, a click outside): App keeps good times and closes, or shows red.
// onCancel (Esc, ✕): App closes and drops what was typed.
function TimePanel({ isRecording, text, error, locked, canUsePins, onTextChange, onUsePins, onConfirm, onCancel }) {
  const panelRef = useRef(null);
  // A click or tap anywhere else confirms. The ⏱ button is not "anywhere else": it does it itself
  // (else one click would close the panel and open it again). onConfirm is new on every screen
  // update, so the listener is put back each time (cheap: only while the panel is open).
  useEffect(() => {
    const confirmOutside = (e) => {
      if (!panelRef.current.contains(e.target) && !e.target.closest('[aria-controls="time-panel"]')) onConfirm();
    };
    document.addEventListener("pointerdown", confirmOutside);
    return () => document.removeEventListener("pointerdown", confirmOutside);
  }, [onConfirm]);

  const box = (key, label) => (
    <label className="flex items-center gap-1.5 text-sm font-bold text-slate-700">
      {label}
      <input
        type="text"
        inputMode="decimal"
        value={text[key]}
        disabled={locked}
        placeholder="–"
        autoComplete="off"
        onChange={(e) => onTextChange(key, e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") onConfirm(); }}
        className="w-16 h-8 px-2 border border-gray-400 rounded text-base font-semibold text-right bg-white text-gray-800 disabled:opacity-50 focus:outline-none focus:border-gray-700 focus:shadow-[0_0_0_3px_rgba(55,65,81,0.18)]"
      />
      s
    </label>
  );
  const hint = isRecording
    ? "Empty: records until you press Pause."
    : canUsePins
      ? "Empty: the whole recording."
      : "Empty: the whole recording. Set pins A and B (Charts tab) to use A → B.";

  return (
    <div
      ref={panelRef}
      id="time-panel"
      role="dialog"
      aria-label="Time"
      onKeyDown={(e) => { if (e.key === "Escape") onCancel(); }}
      className={KAREN_TIME_PANEL}
    >
      <div className="flex items-center">
        <h2 className="flex-1 text-sm font-bold text-slate-800">{isRecording ? "Stop the recording" : "Play part of it"}</h2>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close"
          className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
        >
          ✕
        </button>
      </div>
      {isRecording ? (
        box("stopAt", "Stop at")
      ) : (
        <div className="flex items-center gap-3">
          {box("from", "From")}
          {box("to", "To")}
        </div>
      )}
      {!isRecording && (
        <button type="button" onClick={onUsePins} disabled={!canUsePins || locked} className={KAREN_PIN_RANGE_BUTTON}>
          A → B
        </button>
      )}
      <p role={error ? "alert" : undefined} className={`text-sm ${error ? "font-semibold text-rose-700" : "text-slate-500"}`}>
        {error ?? hint}
      </p>
    </div>
  );
}

export default TimePanel;

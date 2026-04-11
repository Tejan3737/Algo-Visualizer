export function PlaybackControls({
  isPlaying,
  speed,
  onSpeedChange,
  onStart,
  onPause,
  onReset,
  onNext,
  onPrev,
  currentStep,
  totalSteps,
  onSeek,
}) {
  const safeTotal = Math.max(totalSteps, 1)

  return (
    <div className="glass-card controls-card p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={isPlaying ? onPause : onStart}
          className="primary-btn px-4 py-2.5 text-sm font-semibold"
        >
          {isPlaying ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="secondary-btn px-4 py-2.5 text-sm font-semibold"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={onPrev}
          className="secondary-btn px-4 py-2.5 text-sm font-semibold"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={onNext}
          className="secondary-btn px-4 py-2.5 text-sm font-semibold"
        >
          Next
        </button>
      </div>

      <label className="field-label flex items-center gap-3 text-sm">
        <span className="field-label-text mb-0 whitespace-nowrap">Speed</span>
        <input
          type="range"
          min="80"
          max="1400"
          step="20"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="range-control w-full"
        />
        <span className="pill-badge w-24 justify-center text-xs">{speed} ms</span>
      </label>

      <div className="timeline-wrap mt-5">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="section-title">Timeline</span>
          <span className="pill-badge text-xs font-semibold">
            Step {Math.min(currentStep + 1, safeTotal)} / {safeTotal}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={Math.max(safeTotal - 1, 0)}
          step={1}
          value={Math.min(currentStep, safeTotal - 1)}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="range-control w-full"
        />
      </div>
    </div>
  )
}

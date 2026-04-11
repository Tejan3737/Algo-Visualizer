import { motion as Motion } from 'framer-motion'

export function TwoPointerVisualizer({ step }) {
  const heights = step?.heights ?? []
  const max = Math.max(...heights, 1)
  const length = heights.length

  const leftPointer = Math.max(0, Math.min(length - 1, Number.isInteger(step?.left) ? step.left : 0))
  const rightPointer = Math.max(0, Math.min(length - 1, Number.isInteger(step?.right) ? step.right : Math.max(length - 1, 0)))
  const start = Math.min(leftPointer, rightPointer)
  const end = Math.max(leftPointer, rightPointer)
  const width = Math.max(end - start, 0)
  const minHeight = Math.min(heights[leftPointer] ?? 0, heights[rightPointer] ?? 0)
  const waterHeightPct = max > 0 ? (minHeight / max) * 100 : 0
  const waterLeftPct = length > 0 ? (start / length) * 100 : 0
  const waterWidthPct = length > 0 ? ((end - start + 1) / length) * 100 : 0
  const hasContainer = width > 0 && minHeight > 0
  const isBestStep = (step?.currentArea ?? 0) > 0 && (step?.currentArea ?? 0) === (step?.bestArea ?? 0)

  return (
    <section className="glass-card content-panel visualizer-card two-pointer-card p-5 sm:p-6">
      <h3 className="section-title mb-4">Container With Most Water</h3>
      <div className="viz-surface rounded-xl p-4">
        <div className="tp-chart">
          <div className="tp-horizon" />

          {hasContainer ? (
            <Motion.div
              className={`tp-water-layer ${isBestStep ? 'is-best' : ''}`}
              initial={false}
              animate={{
                left: `${waterLeftPct}%`,
                width: `${waterWidthPct}%`,
                height: `${Math.max(4, waterHeightPct)}%`,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 26, mass: 0.9 }}
            >
              <span className="tp-water-wave" />
              <span className="tp-water-shine" />
            </Motion.div>
          ) : null}

          <div className="tp-bars-row">
          {heights.map((h, i) => {
            const isLeft = i === leftPointer
            const isRight = i === rightPointer
            const inWindow = i >= start && i <= end
            const heightPct = Math.max(6, (h / max) * 100)

            let stateClass = 'tp-bar is-default'
            if (inWindow) stateClass = 'tp-bar is-window'
            if (isLeft) stateClass = 'tp-bar is-left'
            if (isRight) stateClass = 'tp-bar is-right'

            return (
              <div key={`${i}-${h}`} className="tp-column">
                <Motion.div
                  layout
                  animate={
                    isLeft || isRight
                      ? { scaleX: [1, 1.05, 1], filter: ['brightness(1)', 'brightness(1.18)', 'brightness(1)'] }
                      : { scaleX: 1, filter: 'brightness(1)' }
                  }
                  transition={{
                    layout: { type: 'spring', stiffness: 260, damping: 23 },
                    scaleX: { duration: 0.28, ease: 'easeInOut' },
                    filter: { duration: 0.28, ease: 'easeInOut' },
                  }}
                  className={stateClass}
                  style={{ height: `${heightPct}%` }}
                />

                {(isLeft || isRight) && (
                  <Motion.span
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`tp-pointer-pill ${isLeft ? 'left' : 'right'}`}
                    style={{ bottom: `calc(${heightPct}% + 0.24rem)` }}
                  >
                    {isLeft ? 'L' : 'R'}
                  </Motion.span>
                )}
              </div>
            )
          })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-3 text-xs sm:text-sm">
          <p className="metric-chip">Current Area: {step?.currentArea ?? 0}</p>
          <p className="metric-chip">Best Area: {step?.bestArea ?? 0}</p>
          <p className="metric-chip">Width: {width}</p>
          <p className="metric-chip">Water Height: {minHeight}</p>
        </div>
      </div>
    </section>
  )
}

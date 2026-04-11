import { useMemo } from 'react'
import { motion as Motion } from 'framer-motion'

export function SortingVisualizer({ title = 'Array Bars', step, steps = [], currentStep = 0, showValues = true }) {
  const values = step?.array ?? []
  const barIds = step?.barIds?.length === values.length ? step.barIds : values.map((_, index) => index)
  const bars = barIds.map((id, index) => ({ id, index, value: values[index] }))
  const max = Math.max(...values, 1)
  const min = values.length ? Math.min(...values) : 0

  const stats = useMemo(() => {
    const timeline = steps.slice(0, Math.max(1, currentStep + 1))
    let comparisons = 0
    let writes = 0
    let swapOps = 0

    timeline.forEach((frame) => {
      const activeCount = frame?.active?.length ?? 0
      const writeCount = frame?.swapped?.length ?? 0

      if (activeCount >= 2) comparisons += 1
      if (writeCount > 0) {
        writes += writeCount
        if (writeCount >= 2) swapOps += 1
      }
    })

    return {
      comparisons,
      writes,
      swapOps,
    }
  }, [steps, currentStep])

  return (
    <section className="glass-card content-panel visualizer-card sorting-card p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h3 className="section-title">{title}</h3>
        <div className="flex flex-wrap gap-2.5 text-[11px] sm:text-xs">
          <span className="pill-badge"><span className="legend-dot legend-active" />Comparing</span>
          <span className="pill-badge"><span className="legend-dot legend-swap" />Swapping</span>
          <span className="pill-badge"><span className="legend-dot legend-sorted" />Sorted</span>
        </div>
      </div>

      <div className="mb-4 grid gap-3 text-xs sm:grid-cols-3 sm:text-sm xl:grid-cols-6">
        <p className="metric-chip">Length: {values.length}</p>
        <p className="metric-chip">Min: {min}</p>
        <p className="metric-chip">Max: {max}</p>
        <p className="metric-chip">Comparisons: {stats.comparisons}</p>
        <p className="metric-chip">Swap Ops: {stats.swapOps}</p>
        <p className="metric-chip">Writes: {stats.writes}</p>
      </div>

      <div className="sorting-chart viz-surface rounded-xl p-4">
        <div className="chart-grid" aria-hidden>
          {[25, 50, 75, 100].map((mark) => (
            <div key={mark} className="chart-grid-line">
              <span>{mark}%</span>
            </div>
          ))}
        </div>

        <div className="sorting-bars-stack relative z-10 overflow-y-auto pr-2">
          {bars.map((bar) => {
            const isActive = step?.active?.includes(bar.index)
            const isSwap = step?.swapped?.includes(bar.index)
            const isSorted = step?.sorted?.includes(bar.index)
            const widthPct = Math.max(5, (bar.value / max) * 100)

            let stateClass = 'bar-state-default'
            if (isSorted) stateClass = 'bar-state-sorted'
            if (isActive) stateClass = 'bar-state-active'
            if (isSwap) stateClass = 'bar-state-swap'

            return (
              <Motion.div
                key={bar.id}
                layout="position"
                animate={
                  isSwap
                    ? { x: [0, 16, -12, 0], scale: [1, 1.05, 1], rotate: [0, 0.4, -0.4, 0] }
                    : isActive
                      ? { x: [0, 4, 0], scale: [1, 1.02, 1] }
                      : { x: 0, scale: 1, rotate: 0 }
                }
                transition={{
                  layout: { type: 'spring', stiffness: 320, damping: 25, mass: 0.75 },
                  x: { duration: isSwap ? 0.34 : 0.22, ease: 'easeInOut' },
                  scale: { duration: isSwap ? 0.34 : 0.22, ease: 'easeInOut' },
                  rotate: { duration: 0.34, ease: 'easeInOut' },
                }}
                className={`bar-row ${isActive ? 'row-active' : ''} ${isSwap ? 'row-swap' : ''}`}
              >
                <span className="bar-index">{bar.index}</span>

                <div className="bar-track">
                  <Motion.div
                    layout
                    animate={
                      isSwap
                        ? { filter: ['brightness(1)', 'brightness(1.3)', 'brightness(1)'] }
                        : isActive
                          ? { filter: ['brightness(1)', 'brightness(1.12)', 'brightness(1)'] }
                          : { filter: 'brightness(1)' }
                    }
                    transition={{
                      layout: { type: 'spring', stiffness: 280, damping: 24 },
                      filter: { duration: isSwap ? 0.34 : 0.24, ease: 'easeInOut' },
                    }}
                    className={`bar-rod-horizontal ${stateClass}`}
                    style={{ width: `${widthPct}%` }}
                  >
                    {showValues ? <span className="bar-inline-value">{bar.value}</span> : null}
                  </Motion.div>
                </div>

                {!showValues ? <span className="value-label text-[10px] font-medium sm:text-xs">{bar.value}</span> : null}
              </Motion.div>
            )
          })}
        </div>
      </div>
      <p className="meta-note mt-4 text-xs sm:text-sm">Each horizontal bar length represents the number value at that index.</p>
    </section>
  )
}

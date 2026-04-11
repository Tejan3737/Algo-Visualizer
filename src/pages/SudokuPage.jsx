import { useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { InputPanel } from '../components/InputPanel'
import { PlaybackControls } from '../components/PlaybackControls'
import { SudokuVisualizer } from '../components/SudokuVisualizer'
import { ExplanationPanel } from '../components/ExplanationPanel'
import { ComplexityBadge } from '../components/ComplexityBadge'
import { CodePanel } from '../components/CodePanel'
import { algorithmMap } from '../data/algorithms'
import { usePlayback } from '../hooks/usePlayback'
import { defaultSudoku, sudokuToString } from '../algorithms/sudoku'
import { buildSteps } from '../utils/visualizerEngine'

const algorithm = algorithmMap.find((item) => item.id === 'sudoku')

export function SudokuPage() {
  const [sudokuText, setSudokuText] = useState(sudokuToString(defaultSudoku))
  const [speed, setSpeed] = useState(360)

  const steps = useMemo(
    () =>
      buildSteps('sudoku', {
        sudokuText,
      }),
    [sudokuText],
  )

  const { currentStep, current, isPlaying, totalSteps, controls } = usePlayback(steps, speed)

  return (
    <div className="page-frame">
      <Motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className="glass-card page-hero p-6 sm:p-7 lg:p-8"
      >
        <p className="section-title mb-2">Constraint Solver</p>
        <h2 className="page-title">Sudoku Visualizer</h2>
        <p className="page-subtitle mt-2">Use a proper 9x9 board page to inspect candidate trials, placements, and final solved grid.</p>
      </Motion.section>

      <Motion.div
        className="page-layout mt-7"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: 0.03, ease: 'easeOut' }}
      >
        <aside className="page-sidebar">
          <InputPanel
            algorithm={algorithm}
            sudokuText={sudokuText}
            onSudokuText={setSudokuText}
          />

          <button type="button" onClick={controls.reset} className="success-btn w-full px-4 py-2.5 text-sm font-semibold">
            Apply Inputs
          </button>
        </aside>

        <main className="page-content">
          <PlaybackControls
            isPlaying={isPlaying}
            speed={speed}
            onSpeedChange={setSpeed}
            onStart={controls.start}
            onPause={controls.pause}
            onReset={controls.reset}
            onNext={controls.next}
            onPrev={controls.prev}
            currentStep={currentStep}
            totalSteps={totalSteps}
            onSeek={controls.setStep}
          />

          <Motion.div
            key="sudoku-visual"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <SudokuVisualizer
              step={current}
              initialGrid={steps?.[0]?.grid}
              solvedGrid={steps?.[Math.max(steps.length - 1, 0)]?.grid}
            />
          </Motion.div>

          <ExplanationPanel text={current?.explanation ?? 'Ready.'} step={currentStep} total={totalSteps} />
          <ComplexityBadge complexity={algorithm?.complexity ?? { time: 'N/A', space: 'N/A' }} />
          <CodePanel title={algorithm?.name ?? 'Sudoku'} code={algorithm?.code ?? ''} />
        </main>
      </Motion.div>
    </div>
  )
}

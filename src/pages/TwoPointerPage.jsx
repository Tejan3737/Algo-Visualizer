import { useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { InputPanel } from '../components/InputPanel'
import { PlaybackControls } from '../components/PlaybackControls'
import { TwoPointerVisualizer } from '../components/TwoPointerVisualizer'
import { ExplanationPanel } from '../components/ExplanationPanel'
import { ComplexityBadge } from '../components/ComplexityBadge'
import { CodePanel } from '../components/CodePanel'
import { algorithmMap } from '../data/algorithms'
import { usePlayback } from '../hooks/usePlayback'
import { buildRandomArray, buildSteps } from '../utils/visualizerEngine'

const algorithm = algorithmMap.find((item) => item.id === 'container')

export function TwoPointerPage() {
  const [arraySize, setArraySize] = useState(18)
  const [arrayText, setArrayText] = useState('32,18,56,11,78,45,29,63,22,70,9,51')
  const [speed, setSpeed] = useState(360)

  const steps = useMemo(
    () =>
      buildSteps('container', {
        arrayText,
        arraySize,
      }),
    [arrayText, arraySize],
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
        <p className="section-title mb-2">Two Pointer Studio</p>
        <h2 className="page-title">Container With Most Water</h2>
        <p className="page-subtitle mt-2">Watch both pointers travel and visualize the changing water container area in real time.</p>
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
            arrayText={arrayText}
            onArrayText={setArrayText}
            arraySize={arraySize}
            onArraySize={(size) => setArraySize(Math.max(5, Math.min(40, Number(size) || 10)))}
            onGenerateRandom={() => {
              setArrayText(buildRandomArray(arraySize).join(','))
              controls.reset()
            }}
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
            key="container-visual"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <TwoPointerVisualizer step={current} />
          </Motion.div>

          <ExplanationPanel text={current?.explanation ?? 'Ready.'} step={currentStep} total={totalSteps} />
          <ComplexityBadge complexity={algorithm?.complexity ?? { time: 'N/A', space: 'N/A' }} />
          <CodePanel title={algorithm?.name ?? 'Two Pointer'} code={algorithm?.code ?? ''} />
        </main>
      </Motion.div>
    </div>
  )
}

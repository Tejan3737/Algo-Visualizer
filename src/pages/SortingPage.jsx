import { useMemo, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { AlgorithmNav } from '../components/AlgorithmNav'
import { InputPanel } from '../components/InputPanel'
import { PlaybackControls } from '../components/PlaybackControls'
import { SortingVisualizer } from '../components/SortingVisualizer'
import { ExplanationPanel } from '../components/ExplanationPanel'
import { ComplexityBadge } from '../components/ComplexityBadge'
import { CodePanel } from '../components/CodePanel'
import { usePlayback } from '../hooks/usePlayback'
import { algorithmGroups } from '../data/algorithms'
import { buildNearlySortedArray, buildRandomArray, buildSteps } from '../utils/visualizerEngine'

const sortingGroup = algorithmGroups.find((group) => group.title === 'Sorting')
const sortingAlgorithms = sortingGroup?.items ?? []

export function SortingPage() {
  const [activeAlgorithmId, setActiveAlgorithmId] = useState('bubble')
  const [arraySize, setArraySize] = useState(18)
  const [arrayText, setArrayText] = useState('32,18,56,11,78,45,29,63,22,70,9,51')
  const [speed, setSpeed] = useState(360)
  const [showBarValues, setShowBarValues] = useState(true)
  const [battleMode, setBattleMode] = useState(false)
  const [comparisonAlgorithmId, setComparisonAlgorithmId] = useState('quick')

  const activeAlgorithm = useMemo(
    () => sortingAlgorithms.find((algorithm) => algorithm.id === activeAlgorithmId) ?? sortingAlgorithms[0],
    [activeAlgorithmId],
  )

  const comparisonOptions = useMemo(
    () => sortingAlgorithms.filter((algorithm) => algorithm.id !== activeAlgorithm?.id),
    [activeAlgorithm?.id],
  )

  const selectedComparisonAlgorithm = useMemo(() => {
    const selected = comparisonOptions.find((algorithm) => algorithm.id === comparisonAlgorithmId)
    return selected ?? comparisonOptions[0] ?? null
  }, [comparisonOptions, comparisonAlgorithmId])

  const primarySteps = useMemo(
    () =>
      buildSteps(activeAlgorithm?.id ?? 'bubble', {
        arrayText,
        arraySize,
      }),
    [activeAlgorithm?.id, arrayText, arraySize],
  )

  const comparisonSteps = useMemo(() => {
    if (!battleMode || !selectedComparisonAlgorithm) return []

    return buildSteps(selectedComparisonAlgorithm.id, {
      arrayText,
      arraySize,
    })
  }, [battleMode, selectedComparisonAlgorithm, arrayText, arraySize])

  const playbackFrames = useMemo(() => {
    if (!battleMode || comparisonSteps.length === 0) return primarySteps

    const primaryLast = primarySteps[Math.max(primarySteps.length - 1, 0)]
    const maxLength = Math.max(primarySteps.length, comparisonSteps.length, 1)

    return Array.from({ length: maxLength }, (_, index) => primarySteps[index] ?? primaryLast)
  }, [battleMode, primarySteps, comparisonSteps])

  const { currentStep, current, isPlaying, totalSteps, controls } = usePlayback(playbackFrames, speed)

  const currentPrimaryStep = primarySteps[Math.min(currentStep, Math.max(primarySteps.length - 1, 0))]
  const currentComparisonStep = comparisonSteps[Math.min(currentStep, Math.max(comparisonSteps.length - 1, 0))]

  const setRandomArray = () => {
    setArrayText(buildRandomArray(arraySize).join(','))
    controls.reset()
  }

  const setNearlySortedArray = () => {
    setArrayText(buildNearlySortedArray(arraySize).join(','))
    controls.reset()
  }

  return (
    <div className="page-frame">
      <Motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className="glass-card page-hero p-6 sm:p-7 lg:p-8"
      >
        <p className="section-title mb-2">Sorting Lab</p>
        <h2 className="page-title">Professional Sorting Workspace</h2>
        <p className="page-subtitle mt-2">Switch algorithms, compare side-by-side, and inspect each operation with polished visuals.</p>
      </Motion.section>

      <Motion.div
        className="page-layout mt-7"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: 0.03, ease: 'easeOut' }}
      >
        <aside className="page-sidebar">
          <AlgorithmNav
            groups={[sortingGroup].filter(Boolean)}
            activeId={activeAlgorithm?.id}
            onSelect={(id) => {
              setActiveAlgorithmId(id)
              controls.reset()
            }}
          />

          <InputPanel
            algorithm={activeAlgorithm}
            arrayText={arrayText}
            onArrayText={setArrayText}
            arraySize={arraySize}
            onArraySize={(size) => setArraySize(Math.max(5, Math.min(40, Number(size) || 10)))}
            onGenerateRandom={setRandomArray}
            onGenerateNearlySorted={setNearlySortedArray}
            showBarValues={showBarValues}
            onShowBarValues={setShowBarValues}
            battleMode={battleMode}
            onBattleMode={setBattleMode}
            comparisonAlgorithmId={selectedComparisonAlgorithm?.id ?? ''}
            onComparisonAlgorithm={setComparisonAlgorithmId}
            comparisonOptions={comparisonOptions}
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

          <AnimatePresence mode="wait">
            <Motion.div
              key={`${activeAlgorithm?.id}-${battleMode ? selectedComparisonAlgorithm?.id ?? 'none' : 'solo'}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              {battleMode && selectedComparisonAlgorithm ? (
                <div className="grid gap-4 xl:grid-cols-2">
                  <SortingVisualizer
                    title={`${activeAlgorithm?.name ?? 'Sorting'} (Primary)`}
                    step={currentPrimaryStep}
                    steps={primarySteps}
                    currentStep={Math.min(currentStep, Math.max(primarySteps.length - 1, 0))}
                    showValues={showBarValues}
                  />
                  <SortingVisualizer
                    title={`${selectedComparisonAlgorithm.name} (Comparison)`}
                    step={currentComparisonStep}
                    steps={comparisonSteps}
                    currentStep={Math.min(currentStep, Math.max(comparisonSteps.length - 1, 0))}
                    showValues={showBarValues}
                  />
                </div>
              ) : (
                <SortingVisualizer
                  title={activeAlgorithm?.name ?? 'Sorting'}
                  step={currentPrimaryStep ?? current}
                  steps={primarySteps}
                  currentStep={Math.min(currentStep, Math.max(primarySteps.length - 1, 0))}
                  showValues={showBarValues}
                />
              )}
            </Motion.div>
          </AnimatePresence>

          <ExplanationPanel text={currentPrimaryStep?.explanation ?? current?.explanation ?? 'Ready.'} step={currentStep} total={totalSteps} />
          <ComplexityBadge complexity={activeAlgorithm?.complexity ?? { time: 'N/A', space: 'N/A' }} />
          <CodePanel title={activeAlgorithm?.name ?? 'Sorting'} code={activeAlgorithm?.code ?? ''} />
        </main>
      </Motion.div>
    </div>
  )
}

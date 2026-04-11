import { useMemo } from 'react'
import { motion as Motion } from 'framer-motion'

const rowLabel = (row) => String.fromCharCode(65 + row)

const inSameBox = (row, col, activeRow, activeCol) =>
  Math.floor(row / 3) === Math.floor(activeRow / 3) && Math.floor(col / 3) === Math.floor(activeCol / 3)

const emptyGrid = () => Array.from({ length: 9 }, () => Array(9).fill(0))

const is9x9Grid = (candidate) =>
  Array.isArray(candidate) &&
  candidate.length === 9 &&
  candidate.every((row) => Array.isArray(row) && row.length === 9)

const isSolvedGrid = (candidate) =>
  is9x9Grid(candidate) &&
  candidate.every((row) => row.every((cell) => Number.isInteger(cell) && cell >= 1 && cell <= 9))

function SudokuBoard({
  grid,
  clueGrid,
  activeRow = -1,
  activeCol = -1,
  candidate,
  isBacktracking = false,
  resultMode = false,
}) {
  const hasActive = !resultMode && activeRow >= 0 && activeCol >= 0

  return (
    <div className={`sudoku-shell ${resultMode ? 'sudoku-shell-result' : ''}`}>
      <div
        className={`sudoku-board sudoku-board-grid board-frame overflow-hidden rounded-xl border-2 border-[color:var(--border-strong)] ${resultMode ? 'sudoku-result-board' : ''}`}
        style={{ gridTemplateColumns: 'repeat(9, minmax(0, 1fr))' }}
      >
        {grid.flatMap((row, r) =>
          row.map((cell, c) => {
            const isActive = hasActive && r === activeRow && c === activeCol
            const isGuide = hasActive && !isActive && (r === activeRow || c === activeCol)
            const isBoxGuide = hasActive && !isActive && inSameBox(r, c, activeRow, activeCol)
            const isClue = (clueGrid[r]?.[c] ?? 0) !== 0
            const hasValue = cell !== 0

            const strongTop = r % 3 === 0
            const strongLeft = c % 3 === 0
            const strongBottom = r === 8
            const strongRight = c === 8

            const cellBorderStyle = {
              borderStyle: 'solid',
              borderTopWidth: strongTop ? 2 : 1,
              borderLeftWidth: strongLeft ? 2 : 1,
              borderBottomWidth: strongBottom ? 2 : 0,
              borderRightWidth: strongRight ? 2 : 0,
              borderTopColor: strongTop ? 'var(--sudoku-grid-strong)' : 'var(--sudoku-grid-line)',
              borderLeftColor: strongLeft ? 'var(--sudoku-grid-strong)' : 'var(--sudoku-grid-line)',
              borderBottomColor: strongBottom ? 'var(--sudoku-grid-strong)' : 'transparent',
              borderRightColor: strongRight ? 'var(--sudoku-grid-strong)' : 'transparent',
            }

            return (
              <Motion.div
                key={`${resultMode ? 'result' : 'live'}-${r}-${c}-${cell}-${isClue ? 'clue' : 'entry'}`}
                layout
                transition={{ type: 'spring', stiffness: 320, damping: 28, mass: 0.65 }}
                style={cellBorderStyle}
                className={`sudoku-square aspect-square ${isActive ? (isBacktracking ? 'is-backtrack' : 'is-active') : ''} ${isGuide ? 'is-guide' : ''} ${isBoxGuide ? 'is-box-guide' : ''} ${isClue ? 'is-clue' : 'is-entry'} ${hasValue ? '' : 'is-empty'} ${resultMode ? 'is-result' : ''}`}
              >
                <Motion.span
                  key={`${resultMode ? 'result' : 'live'}-value-${r}-${c}-${cell}`}
                  initial={{ opacity: 0, scale: 0.74 }}
                  animate={{ opacity: hasValue ? 1 : 0.35, scale: 1 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="sudoku-value"
                >
                  {hasValue ? cell : '·'}
                </Motion.span>

                {!resultMode && isActive && candidate ? <span className="sudoku-candidate-chip">{candidate}</span> : null}
              </Motion.div>
            )
          }),
        )}
      </div>
    </div>
  )
}

export function SudokuVisualizer({ step, initialGrid, solvedGrid }) {
  const grid = step?.grid ?? Array.from({ length: 9 }, () => Array(9).fill(0))
  const clueGrid = useMemo(() => {
    if (!Array.isArray(initialGrid) || initialGrid.length !== 9) return emptyGrid()
    return initialGrid.map((row) => row.map((value) => (Number.isFinite(value) ? value : 0)))
  }, [initialGrid])
  const finalGrid = useMemo(() => (isSolvedGrid(solvedGrid) ? solvedGrid : null), [solvedGrid])

  const activeRow = step?.active?.[0] ?? -1
  const activeCol = step?.active?.[1] ?? -1
  const hasActive = activeRow >= 0 && activeCol >= 0
  const activeCellRef = hasActive ? `${rowLabel(activeRow)}${activeCol + 1}` : null
  const isBacktracking = /backtracking/i.test(step?.explanation ?? '')

  return (
    <section className="glass-card content-panel visualizer-card sudoku-card p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="section-title">Sudoku Grid</h3>
        <span className="pill-badge text-xs font-semibold">9x9 with 3x3 Subgrids</span>
      </div>

      <SudokuBoard
        grid={grid}
        clueGrid={clueGrid}
        activeRow={activeRow}
        activeCol={activeCol}
        candidate={step?.candidate}
        isBacktracking={isBacktracking}
      />

      {finalGrid ? (
        <section className="sudoku-result-wrap mt-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h4 className="section-title">Solved Result Grid</h4>
            <span className="pill-badge text-xs font-semibold">Completed</span>
          </div>
          <SudokuBoard grid={finalGrid} clueGrid={clueGrid} resultMode />
        </section>
      ) : null}

      {step?.candidate ? (
        <p className="meta-note mt-4 text-sm">Current candidate: {step.candidate} {activeCellRef ? `at ${activeCellRef}` : ''}</p>
      ) : null}
    </section>
  )
}

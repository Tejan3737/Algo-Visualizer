import { useMemo } from 'react'
import { motion as Motion } from 'framer-motion'

const fileLabel = (index) => String.fromCharCode(65 + index)

const conflictsWithProbe = (row, col, probeRow, probeCol) =>
  row === probeRow || col === probeCol || Math.abs(row - probeRow) === Math.abs(col - probeCol)

const emptyBoard = (size = 8) => Array.from({ length: size }, () => Array(size).fill(0))

export function NQueensVisualizer({ step }) {
  const board = Array.isArray(step?.board) && step.board.length > 0 ? step.board : emptyBoard(8)
  const size = board.length

  const queens = useMemo(
    () =>
      board.flatMap((row, rowIndex) =>
        row.flatMap((cell, colIndex) => (cell === 1 ? [{ row: rowIndex, col: colIndex }] : [])),
      ),
    [board],
  )

  const hasProbe =
    Number.isInteger(step?.row) &&
    Number.isInteger(step?.col) &&
    step.row >= 0 &&
    step.col >= 0 &&
    step.row < size &&
    step.col < size

  const conflictingQueens = useMemo(() => {
    if (!hasProbe) return []
    return queens.filter((queen) => conflictsWithProbe(queen.row, queen.col, step.row, step.col))
  }, [queens, hasProbe, step?.row, step?.col])

  const probeSafe = !hasProbe || conflictingQueens.length === 0

  return (
    <section className="glass-card content-panel visualizer-card nqueens-card p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="section-title">N-Queens Chessboard</h3>
        <span className="pill-badge text-xs font-semibold">N = {size}</span>
      </div>

      <div className="nqv-meta mb-4">
        <span className="nqv-chip">Queens Placed: {step?.placed ?? queens.length}/{size}</span>
        {hasProbe ? (
          <span className="nqv-chip">
            Probe: {fileLabel(step.col)}{size - step.row}
          </span>
        ) : null}
        {hasProbe ? (
          <span className={`nqv-chip ${probeSafe ? 'is-safe' : 'is-danger'}`}>
            {probeSafe ? 'Safe Position' : `${conflictingQueens.length} Conflict${conflictingQueens.length > 1 ? 's' : ''}`}
          </span>
        ) : null}
      </div>

      <div className="nqv-shell">
        <div className="nqv-axis-top" style={{ gridTemplateColumns: `1.25rem repeat(${size}, minmax(0, 1fr))` }}>
          <span className="nqv-axis-corner" />
          {Array.from({ length: size }, (_, col) => (
            <span key={`file-${col}`} className="nqv-axis-cell">
              {fileLabel(col)}
            </span>
          ))}
        </div>

        <div className="nqv-axis-body" style={{ gridTemplateColumns: '1.25rem minmax(0, 1fr)' }}>
          <div className="nqv-axis-left" style={{ gridTemplateRows: `repeat(${size}, minmax(0, 1fr))` }}>
            {Array.from({ length: size }, (_, row) => (
              <span key={`rank-${row}`} className="nqv-axis-cell">
                {size - row}
              </span>
            ))}
          </div>

          <div
            className="nqv-board"
            style={{
              gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
            }}
          >
            {board.flatMap((row, r) =>
              row.map((cell, c) => {
                const isDark = (r + c) % 2 === 1
                const isQueen = cell === 1
                const isProbe = hasProbe && r === step.row && c === step.col
                const inProbeLine = hasProbe && !isProbe && conflictsWithProbe(r, c, step.row, step.col)
                const isConflictQueen =
                  hasProbe &&
                  isQueen &&
                  conflictsWithProbe(r, c, step.row, step.col) &&
                  !(r === step.row && c === step.col)

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`nqv-cell ${isDark ? 'nqv-dark' : 'nqv-light'} ${inProbeLine ? 'nqv-line' : ''} ${isProbe ? 'nqv-probe' : ''}`}
                  >
                    {isConflictQueen ? <span className="nqv-conflict-ring" /> : null}

                    {isQueen ? (
                      <Motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="nqv-queen"
                      >
                        ♛
                      </Motion.span>
                    ) : null}

                    {isProbe ? (
                      <span className={`nqv-probe-tag ${probeSafe ? 'is-safe' : 'is-danger'}`}>
                        {probeSafe ? 'Safe' : 'Conflict'}
                      </span>
                    ) : null}
                  </div>
                )
              }),
            )}
          </div>
        </div>
      </div>

      <p className="meta-note mt-4 text-sm">{step?.explanation ?? 'N-Queens visualization ready.'}</p>
    </section>
  )
}

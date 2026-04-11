export function InputPanel({
  algorithm,
  arrayText,
  onArrayText,
  arraySize,
  onArraySize,
  boardSize,
  onBoardSize,
  sudokuText,
  onSudokuText,
  showBarValues,
  onShowBarValues,
  onGenerateRandom,
  onGenerateNearlySorted,
  battleMode,
  onBattleMode,
  comparisonAlgorithmId,
  onComparisonAlgorithm,
  comparisonOptions,
}) {
  return (
    <section className="glass-card input-card p-5 sm:p-6">
      <h3 className="section-title mb-4">Inputs</h3>

      {(algorithm.type === 'sorting' || algorithm.type === 'two-pointer') && (
        <div className="grid gap-4">
          <label className="field-label">
            <span className="field-label-text">Array Size</span>
            <input
              type="number"
              min={5}
              max={40}
              value={arraySize}
              onChange={(e) => onArraySize(Number(e.target.value))}
              className="input-control"
            />
          </label>
          <label className="field-label">
            <span className="field-label-text">Custom Values (comma separated)</span>
            <textarea
              rows={4}
              value={arrayText}
              onChange={(e) => onArrayText(e.target.value)}
              className="textarea-control"
              placeholder="10, 24, 18, 70, 30"
            />
          </label>

          <div className={`grid gap-3 ${algorithm.type === 'sorting' ? 'sm:grid-cols-2' : ''}`}>
            <button type="button" className="secondary-btn px-4 py-2.5 text-sm font-semibold" onClick={onGenerateRandom}>
              Random Array
            </button>
            {algorithm.type === 'sorting' ? (
              <button
                type="button"
                className="secondary-btn px-4 py-2.5 text-sm font-semibold"
                onClick={onGenerateNearlySorted}
              >
                Nearly Sorted
              </button>
            ) : null}
          </div>

          {algorithm.type === 'sorting' ? (
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={showBarValues}
                onChange={(e) => onShowBarValues(e.target.checked)}
              />
              <span>Show values directly on bars</span>
            </label>
          ) : null}

          {algorithm.type === 'sorting' ? (
            <div className="grid gap-3">
              <label className="toggle-row">
                <input
                  type="checkbox"
                  checked={battleMode}
                  onChange={(e) => onBattleMode(e.target.checked)}
                />
                <span>Battle mode (side-by-side comparison)</span>
              </label>

              {battleMode ? (
                <label className="field-label">
                  <span className="field-label-text">Comparison Algorithm</span>
                  <select
                    value={comparisonAlgorithmId}
                    onChange={(e) => onComparisonAlgorithm(e.target.value)}
                    className="input-control"
                  >
                    {comparisonOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
            </div>
          ) : null}
        </div>
      )}

      {algorithm.type === 'nqueens' && (
        <label className="field-label">
          <span className="field-label-text">Board Size (N)</span>
          <input
            type="number"
            min={4}
            max={10}
            value={boardSize}
            onChange={(e) => onBoardSize(Number(e.target.value))}
            className="input-control"
          />
        </label>
      )}

      {algorithm.type === 'sudoku' && (
        <label className="field-label">
          <span className="field-label-text">Sudoku Grid (81 digits, 0 for empty)</span>
          <textarea
            rows={6}
            value={sudokuText}
            onChange={(e) => onSudokuText(e.target.value)}
            className="textarea-control font-mono text-xs sm:text-sm"
          />
        </label>
      )}
    </section>
  )
}

const buildBoard = (size, positions) => {
  const board = Array.from({ length: size }, () => Array(size).fill(0))
  positions.forEach((col, row) => {
    if (col >= 0) {
      board[row][col] = 1
    }
  })
  return board
}

const isSafe = (positions, row, col) => {
  for (let r = 0; r < row; r += 1) {
    const c = positions[r]
    if (c === col) return false
    if (Math.abs(c - col) === Math.abs(r - row)) return false
  }
  return true
}

export const generateNQueensSteps = (size) => {
  const n = Math.max(4, Math.min(10, Number(size) || 8))
  const positions = Array(n).fill(-1)
  const steps = [
    {
      board: buildBoard(n, positions),
      row: 0,
      col: 0,
      placed: 0,
      event: 'start',
      explanation: `Starting N-Queens for N = ${n}.`,
    },
  ]

  // Depth-first search with backtracking, visualized one decision at a time.
  const solve = (row) => {
    if (row === n) {
      steps.push({
        board: buildBoard(n, positions),
        row,
        col: -1,
        placed: n,
        event: 'success',
        explanation: 'All queens placed successfully.',
      })
      return true
    }

    for (let col = 0; col < n; col += 1) {
      steps.push({
        board: buildBoard(n, positions),
        row,
        col,
        placed: row,
        event: 'try',
        explanation: `Trying to place queen at row ${row}, column ${col}.`,
      })

      if (isSafe(positions, row, col)) {
        positions[row] = col
        steps.push({
          board: buildBoard(n, positions),
          row,
          col,
          placed: row + 1,
          event: 'place',
          explanation: `Placed queen at row ${row}, column ${col}.`,
        })

        if (solve(row + 1)) return true

        positions[row] = -1
        steps.push({
          board: buildBoard(n, positions),
          row,
          col,
          placed: row,
          event: 'backtrack',
          explanation: `Backtracking from row ${row}, column ${col}.`,
        })
      }
    }

    return false
  }

  solve(0)

  return steps
}

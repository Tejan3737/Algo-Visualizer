const cloneGrid = (grid) => grid.map((row) => [...row])

export const defaultSudoku = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
]

const isValid = (grid, row, col, num) => {
  for (let i = 0; i < 9; i += 1) {
    if (grid[row][i] === num || grid[i][col] === num) return false
  }

  const boxRow = Math.floor(row / 3) * 3
  const boxCol = Math.floor(col / 3) * 3

  for (let r = boxRow; r < boxRow + 3; r += 1) {
    for (let c = boxCol; c < boxCol + 3; c += 1) {
      if (grid[r][c] === num) return false
    }
  }

  return true
}

const findEmpty = (grid) => {
  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      if (grid[row][col] === 0) return [row, col]
    }
  }
  return null
}

export const parseSudokuInput = (text) => {
  const cleaned = text.replace(/\s/g, '')
  if (!/^[0-9]{81}$/.test(cleaned)) return null

  const result = []
  for (let i = 0; i < 9; i += 1) {
    result.push(cleaned.slice(i * 9, i * 9 + 9).split('').map(Number))
  }
  return result
}

export const sudokuToString = (grid) => grid.flat().join('')

export const generateSudokuSteps = (initialGrid) => {
  const grid = cloneGrid(initialGrid)
  const steps = [
    {
      grid: cloneGrid(grid),
      active: [-1, -1],
      explanation: 'Starting Sudoku backtracking solver.',
    },
  ]

  // Standard backtracking solver that emits timeline snapshots for the UI.
  const solve = () => {
    const empty = findEmpty(grid)
    if (!empty) {
      steps.push({
        grid: cloneGrid(grid),
        active: [-1, -1],
        explanation: 'Sudoku solved successfully.',
      })
      return true
    }

    const [row, col] = empty

    for (let num = 1; num <= 9; num += 1) {
      steps.push({
        grid: cloneGrid(grid),
        active: [row, col],
        candidate: num,
        explanation: `Trying ${num} at row ${row + 1}, col ${col + 1}.`,
      })

      if (isValid(grid, row, col, num)) {
        grid[row][col] = num
        steps.push({
          grid: cloneGrid(grid),
          active: [row, col],
          candidate: num,
          explanation: `Placed ${num} at row ${row + 1}, col ${col + 1}.`,
        })

        if (solve()) return true

        grid[row][col] = 0
        steps.push({
          grid: cloneGrid(grid),
          active: [row, col],
          candidate: num,
          explanation: `Backtracking at row ${row + 1}, col ${col + 1}.`,
        })
      }
    }

    return false
  }

  solve()
  return steps
}

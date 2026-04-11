import {
  generateBubbleSortSteps,
  generateMergeSortSteps,
  generateQuickSortSteps,
  generateSelectionSortSteps,
  parseArrayInput,
} from '../algorithms/sorting'
import { generateContainerSteps } from '../algorithms/twoPointer'
import { generateNQueensSteps } from '../algorithms/nQueens'
import { defaultSudoku, generateSudokuSteps, parseSudokuInput } from '../algorithms/sudoku'

const randomInRange = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

export const buildRandomArray = (size) =>
  Array.from({ length: size }, () => randomInRange(8, 98))

export const buildNearlySortedArray = (size) => {
  const base = Array.from({ length: size }, (_, index) => index + 1)
    .map((n) => n * Math.floor(90 / Math.max(1, size)) + 8)
    .map((n) => Math.min(99, n))

  const swaps = Math.max(1, Math.floor(size / 5))
  for (let i = 0; i < swaps; i += 1) {
    const left = randomInRange(0, size - 1)
    const right = randomInRange(0, size - 1)
    ;[base[left], base[right]] = [base[right], base[left]]
  }

  return base
}

export const buildSteps = (algorithmId, { arrayText = '', arraySize = 18, boardSize = 8, sudokuText = '' } = {}) => {
  const values = parseArrayInput(arrayText, arraySize)

  switch (algorithmId) {
    case 'bubble':
      return generateBubbleSortSteps(values)
    case 'selection':
      return generateSelectionSortSteps(values)
    case 'merge':
      return generateMergeSortSteps(values)
    case 'quick':
      return generateQuickSortSteps(values)
    case 'container':
      return generateContainerSteps(values)
    case 'nqueens':
      return generateNQueensSteps(boardSize)
    case 'sudoku': {
      const parsed = parseSudokuInput(sudokuText) || defaultSudoku
      return generateSudokuSteps(parsed)
    }
    default:
      return generateBubbleSortSteps(values)
  }
}

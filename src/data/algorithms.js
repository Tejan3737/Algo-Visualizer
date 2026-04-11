export const algorithmGroups = [
  {
    title: 'Sorting',
    items: [
      {
        id: 'bubble',
        name: 'Bubble Sort',
        type: 'sorting',
        complexity: { time: 'O(n^2)', space: 'O(1)' },
        code: `function bubbleSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`,
      },
      {
        id: 'selection',
        name: 'Selection Sort',
        type: 'sorting',
        complexity: { time: 'O(n^2)', space: 'O(1)' },
        code: `function selectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) minIndex = j;
    }
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
  }
  return arr;
}`,
      },
      {
        id: 'merge',
        name: 'Merge Sort',
        type: 'sorting',
        complexity: { time: 'O(n log n)', space: 'O(n)' },
        code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}`,
      },
      {
        id: 'quick',
        name: 'Quick Sort',
        type: 'sorting',
        complexity: { time: 'O(n log n) avg', space: 'O(log n)' },
        code: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivot = partition(arr, low, high);
    quickSort(arr, low, pivot - 1);
    quickSort(arr, pivot + 1, high);
  }
  return arr;
}`,
      },
    ],
  },
  {
    title: 'Two Pointer',
    items: [
      {
        id: 'container',
        name: 'Container With Most Water',
        type: 'two-pointer',
        complexity: { time: 'O(n)', space: 'O(1)' },
        code: `function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    const area = (right - left) * Math.min(height[left], height[right]);
    best = Math.max(best, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}`,
      },
    ],
  },
  {
    title: 'Backtracking',
    items: [
      {
        id: 'nqueens',
        name: 'N-Queens',
        type: 'nqueens',
        complexity: { time: 'O(N!)', space: 'O(N)' },
        code: `function solveNQueens(n) {
  const board = Array.from({ length: n }, () => Array(n).fill('.'));
  const res = [];
  function backtrack(row) {
    if (row === n) return res.push(board.map((r) => r.join('')));
    for (let col = 0; col < n; col++) {
      if (isSafe(board, row, col)) {
        board[row][col] = 'Q';
        backtrack(row + 1);
        board[row][col] = '.';
      }
    }
  }
  backtrack(0);
  return res;
}`,
      },
      {
        id: 'sudoku',
        name: 'Sudoku Solver',
        type: 'sudoku',
        complexity: { time: 'O(9^(n*n))', space: 'O(n*n)' },
        code: `function solveSudoku(board) {
  const empty = findEmpty(board);
  if (!empty) return true;
  const [row, col] = empty;
  for (let num = 1; num <= 9; num++) {
    if (isValid(board, row, col, num)) {
      board[row][col] = num;
      if (solveSudoku(board)) return true;
      board[row][col] = 0;
    }
  }
  return false;
}`,
      },
    ],
  },
]

export const algorithmMap = algorithmGroups.flatMap((group) => group.items)

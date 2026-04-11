const snapshot = (array, barIds, extra = {}) => ({
  array: [...array],
  barIds: [...barIds],
  active: [],
  swapped: [],
  sorted: [],
  explanation: '',
  ...extra,
})

export const parseArrayInput = (value, fallbackLength = 20) => {
  const cleaned = value
    .split(',')
    .map((v) => Number(v.trim()))
    .filter((n) => Number.isFinite(n))

  if (cleaned.length > 1) {
    return cleaned.map((n) => Math.max(5, Math.min(100, n)))
  }

  return Array.from({ length: fallbackLength }, () => Math.floor(Math.random() * 90) + 10)
}

export const generateBubbleSortSteps = (inputArray) => {
  const array = [...inputArray]
  const barIds = array.map((_, index) => index)
  const steps = [snapshot(array, barIds, { explanation: 'Initial array ready for Bubble Sort.' })]

  for (let i = 0; i < array.length - 1; i += 1) {
    for (let j = 0; j < array.length - i - 1; j += 1) {
      steps.push(
        snapshot(array, barIds, {
          active: [j, j + 1],
          sorted: Array.from({ length: i }, (_, k) => array.length - 1 - k),
          explanation: `Comparing index ${j} and ${j + 1}.`,
        }),
      )

      if (array[j] > array[j + 1]) {
        ;[array[j], array[j + 1]] = [array[j + 1], array[j]]
        ;[barIds[j], barIds[j + 1]] = [barIds[j + 1], barIds[j]]
        steps.push(
          snapshot(array, barIds, {
            swapped: [j, j + 1],
            sorted: Array.from({ length: i }, (_, k) => array.length - 1 - k),
            explanation: `Swapped ${array[j + 1]} and ${array[j]} because left was larger.`,
          }),
        )
      }
    }

    steps.push(
      snapshot(array, barIds, {
        sorted: Array.from({ length: i + 1 }, (_, k) => array.length - 1 - k),
        explanation: `Element at index ${array.length - 1 - i} is now fixed in sorted position.`,
      }),
    )
  }

  steps.push(
    snapshot(array, barIds, {
      sorted: Array.from({ length: array.length }, (_, i) => i),
      explanation: 'Bubble Sort completed.',
    }),
  )
  return steps
}

export const generateSelectionSortSteps = (inputArray) => {
  const array = [...inputArray]
  const barIds = array.map((_, index) => index)
  const steps = [snapshot(array, barIds, { explanation: 'Initial array ready for Selection Sort.' })]

  for (let i = 0; i < array.length - 1; i += 1) {
    let minIndex = i
    steps.push(snapshot(array, barIds, { active: [i], explanation: `Starting search for minimum from index ${i}.` }))

    for (let j = i + 1; j < array.length; j += 1) {
      steps.push(
        snapshot(array, barIds, {
          active: [minIndex, j],
          sorted: Array.from({ length: i }, (_, k) => k),
          explanation: `Comparing current minimum index ${minIndex} with index ${j}.`,
        }),
      )

      if (array[j] < array[minIndex]) {
        minIndex = j
        steps.push(
          snapshot(array, barIds, {
            active: [i, minIndex],
            sorted: Array.from({ length: i }, (_, k) => k),
            explanation: `New minimum found at index ${minIndex}.`,
          }),
        )
      }
    }

    if (minIndex !== i) {
      ;[array[i], array[minIndex]] = [array[minIndex], array[i]]
      ;[barIds[i], barIds[minIndex]] = [barIds[minIndex], barIds[i]]
      steps.push(
        snapshot(array, barIds, {
          swapped: [i, minIndex],
          sorted: Array.from({ length: i }, (_, k) => k),
          explanation: `Placed new minimum at index ${i}.`,
        }),
      )
    }

    steps.push(
      snapshot(array, barIds, {
        sorted: Array.from({ length: i + 1 }, (_, k) => k),
        explanation: `Prefix [0..${i}] is now sorted.`,
      }),
    )
  }

  steps.push(
    snapshot(array, barIds, {
      sorted: Array.from({ length: array.length }, (_, i) => i),
      explanation: 'Selection Sort completed.',
    }),
  )

  return steps
}

export const generateMergeSortSteps = (inputArray) => {
  const array = [...inputArray]
  const barIds = array.map((_, index) => index)
  const steps = [snapshot(array, barIds, { explanation: 'Initial array ready for Merge Sort.' })]

  // Merge two sorted halves while recording each write into the timeline.
  const merge = (left, mid, right) => {
    const leftPart = array.slice(left, mid + 1)
    const rightPart = array.slice(mid + 1, right + 1)
    const leftIds = barIds.slice(left, mid + 1)
    const rightIds = barIds.slice(mid + 1, right + 1)
    let i = 0
    let j = 0
    let k = left

    while (i < leftPart.length && j < rightPart.length) {
      steps.push(
        snapshot(array, barIds, {
          active: [left + i, mid + 1 + j],
          explanation: `Merging ranges [${left}, ${mid}] and [${mid + 1}, ${right}].`,
        }),
      )

      if (leftPart[i] <= rightPart[j]) {
        array[k] = leftPart[i]
        barIds[k] = leftIds[i]
        i += 1
      } else {
        array[k] = rightPart[j]
        barIds[k] = rightIds[j]
        j += 1
      }

      steps.push(
        snapshot(array, barIds, {
          swapped: [k],
          explanation: `Placed ${array[k]} at index ${k}.`,
        }),
      )
      k += 1
    }

    while (i < leftPart.length) {
      array[k] = leftPart[i]
      barIds[k] = leftIds[i]
      steps.push(
        snapshot(array, barIds, {
          swapped: [k],
          explanation: `Copied remaining left value ${array[k]} into index ${k}.`,
        }),
      )
      i += 1
      k += 1
    }

    while (j < rightPart.length) {
      array[k] = rightPart[j]
      barIds[k] = rightIds[j]
      steps.push(
        snapshot(array, barIds, {
          swapped: [k],
          explanation: `Copied remaining right value ${array[k]} into index ${k}.`,
        }),
      )
      j += 1
      k += 1
    }
  }

  const divide = (left, right) => {
    if (left >= right) return
    const mid = Math.floor((left + right) / 2)
    divide(left, mid)
    divide(mid + 1, right)
    merge(left, mid, right)
  }

  divide(0, array.length - 1)

  steps.push(
    snapshot(array, barIds, {
      sorted: Array.from({ length: array.length }, (_, i) => i),
      explanation: 'Merge Sort completed.',
    }),
  )

  return steps
}

export const generateQuickSortSteps = (inputArray) => {
  const array = [...inputArray]
  const barIds = array.map((_, index) => index)
  const steps = [snapshot(array, barIds, { explanation: 'Initial array ready for Quick Sort.' })]

  // Lomuto partitioning, captured as UI steps for each comparison and swap.
  const partition = (low, high) => {
    const pivot = array[high]
    let i = low - 1
    steps.push(
      snapshot(array, barIds, {
        active: [high],
        explanation: `Selected pivot ${pivot} at index ${high}.`,
      }),
    )

    for (let j = low; j < high; j += 1) {
      steps.push(
        snapshot(array, barIds, {
          active: [j, high],
          explanation: `Comparing index ${j} with pivot ${pivot}.`,
        }),
      )

      if (array[j] < pivot) {
        i += 1
        ;[array[i], array[j]] = [array[j], array[i]]
        ;[barIds[i], barIds[j]] = [barIds[j], barIds[i]]
        steps.push(
          snapshot(array, barIds, {
            swapped: [i, j],
            explanation: `Moved ${array[i]} before pivot boundary.`,
          }),
        )
      }
    }

    ;[array[i + 1], array[high]] = [array[high], array[i + 1]]
    ;[barIds[i + 1], barIds[high]] = [barIds[high], barIds[i + 1]]
    steps.push(
      snapshot(array, barIds, {
        swapped: [i + 1, high],
        sorted: [i + 1],
        explanation: `Placed pivot ${pivot} at correct index ${i + 1}.`,
      }),
    )

    return i + 1
  }

  const quick = (low, high) => {
    if (low < high) {
      const pi = partition(low, high)
      quick(low, pi - 1)
      quick(pi + 1, high)
    }
  }

  quick(0, array.length - 1)

  steps.push(
    snapshot(array, barIds, {
      sorted: Array.from({ length: array.length }, (_, i) => i),
      explanation: 'Quick Sort completed.',
    }),
  )

  return steps
}

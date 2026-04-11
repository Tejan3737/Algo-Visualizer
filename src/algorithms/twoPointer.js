export const generateContainerSteps = (heights) => {
  const arr = heights.map((h) => Math.max(1, Math.min(100, Number(h) || 1)))
  const steps = [
    {
      heights: arr,
      left: 0,
      right: arr.length - 1,
      bestArea: 0,
      currentArea: 0,
      explanation: 'Initialize two pointers at both ends of the array.',
    },
  ]

  let left = 0
  let right = arr.length - 1
  let bestArea = 0

  while (left < right) {
    const width = right - left
    const minHeight = Math.min(arr[left], arr[right])
    const area = width * minHeight
    bestArea = Math.max(bestArea, area)

    steps.push({
      heights: arr,
      left,
      right,
      bestArea,
      currentArea: area,
      explanation: `Area = width (${width}) x minHeight (${minHeight}) = ${area}. Best so far: ${bestArea}.`,
    })

    if (arr[left] < arr[right]) {
      left += 1
      steps.push({
        heights: arr,
        left,
        right,
        bestArea,
        currentArea: area,
        explanation: 'Move left pointer inward to search for taller boundary.',
      })
    } else {
      right -= 1
      steps.push({
        heights: arr,
        left,
        right,
        bestArea,
        currentArea: area,
        explanation: 'Move right pointer inward to search for taller boundary.',
      })
    }
  }

  steps.push({
    heights: arr,
    left,
    right,
    bestArea,
    currentArea: 0,
    explanation: `Completed. Maximum container area is ${bestArea}.`,
  })

  return steps
}

import { useEffect, useMemo, useState } from 'react'

export const usePlayback = (steps, speedMs) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const totalSteps = steps.length

  useEffect(() => {
    if (!isPlaying || totalSteps === 0) return undefined
    if (currentStep >= totalSteps - 1) return undefined

    // Drive animation one step at a time based on user-selected speed.
    const id = window.setTimeout(() => {
      setCurrentStep((prev) => {
        const next = Math.min(prev + 1, totalSteps - 1)
        if (next >= totalSteps - 1) {
          setIsPlaying(false)
        }
        return next
      })
    }, speedMs)

    return () => window.clearTimeout(id)
  }, [isPlaying, currentStep, speedMs, totalSteps])

  const controls = useMemo(
    () => ({
      start: () => setIsPlaying(true),
      pause: () => setIsPlaying(false),
      reset: () => {
        setIsPlaying(false)
        setCurrentStep(0)
      },
      next: () => {
        setIsPlaying(false)
        setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1))
      },
      prev: () => {
        setIsPlaying(false)
        setCurrentStep((prev) => Math.max(prev - 1, 0))
      },
      setStep: (index) => {
        setIsPlaying(false)
        setCurrentStep(Math.max(0, Math.min(index, totalSteps - 1)))
      },
    }),
    [totalSteps],
  )

  return {
    currentStep: Math.min(currentStep, Math.max(0, totalSteps - 1)),
    current: steps[Math.min(currentStep, Math.max(0, totalSteps - 1))],
    isPlaying,
    totalSteps,
    controls,
  }
}

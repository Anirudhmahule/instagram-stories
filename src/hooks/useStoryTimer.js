import { useState, useEffect, useRef } from 'react'

const STORY_DURATION = 5000

export function useStoryTimer({ onComplete, isPaused, isReady, storyKey }) {
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef(null)
  const elapsedRef = useRef(0)
  const lastTickRef = useRef(null)

  const clearTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  // Reset everything when story changes
  useEffect(() => {
    clearTimer()
    setProgress(0)
    elapsedRef.current = 0
    lastTickRef.current = null
  }, [storyKey])

  // Run timer when ready and not paused
  useEffect(() => {
    if (!isReady || isPaused) {
      clearTimer()
      return
    }

    lastTickRef.current = Date.now()

    intervalRef.current = setInterval(() => {
      const now = Date.now()
      const delta = now - lastTickRef.current
      lastTickRef.current = now
      elapsedRef.current += delta

      const newProgress = Math.min((elapsedRef.current / STORY_DURATION) * 100, 100)
      setProgress(newProgress)

      if (newProgress >= 100) {
        clearTimer()
        onComplete()
      }
    }, 50)

    return clearTimer
  }, [isReady, isPaused, storyKey, onComplete])

  return { progress }
}

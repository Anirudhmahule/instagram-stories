import { useState, useEffect, useRef, useCallback } from 'react'

const STORY_DURATION = 5000 // 5 seconds

export function useStoryTimer({ onComplete, isPaused, isReady }) {
  const [progress, setProgress] = useState(0)
  const animationFrameRef = useRef(null)
  const startTimeRef = useRef(null)
  const pausedAtRef = useRef(0)

  const reset = useCallback(() => {
    setProgress(0)
    pausedAtRef.current = 0
    startTimeRef.current = null
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
  }, [])

  useEffect(() => {
    // Don't start if not ready or paused
    if (!isReady || isPaused) {
      if (isPaused && animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
        pausedAtRef.current = Date.now() - startTimeRef.current
      }
      return
    }

    // Initialize start time
    if (startTimeRef.current === null) {
      startTimeRef.current = Date.now() - pausedAtRef.current
    } else {
      startTimeRef.current = Date.now() - pausedAtRef.current
    }

    const animate = () => {
      const now = Date.now()
      const elapsed = now - startTimeRef.current
      const newProgress = Math.min((elapsed / STORY_DURATION) * 100, 100)

      setProgress(newProgress)

      if (newProgress >= 100) {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
          animationFrameRef.current = null
        }
        onComplete()
      } else {
        animationFrameRef.current = requestAnimationFrame(animate)
      }
    }

    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
    }
  }, [isReady, isPaused, onComplete])

  return { progress, reset }
}

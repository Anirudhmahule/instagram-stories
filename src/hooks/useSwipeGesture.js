import { useRef, useCallback } from 'react'

const SWIPE_THRESHOLD = 50
const SWIPE_VELOCITY_THRESHOLD = 0.3

export function useSwipeGesture({ onSwipeLeft, onSwipeRight, onSwipeDown }) {
  const touchStartRef = useRef({ x: 0, y: 0, time: 0 })
  const touchEndRef = useRef({ x: 0, y: 0, time: 0 })

  const handleTouchStart = useCallback((e) => {
    const touch = e.touches[0]
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now()
    }
  }, [])

  const handleTouchEnd = useCallback((e) => {
    const touch = e.changedTouches[0]
    touchEndRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now()
    }

    const deltaX = touchEndRef.current.x - touchStartRef.current.x
    const deltaY = touchEndRef.current.y - touchStartRef.current.y
    const deltaTime = touchEndRef.current.time - touchStartRef.current.time
    const velocityX = Math.abs(deltaX) / deltaTime
    const velocityY = Math.abs(deltaY) / deltaTime

    const absX = Math.abs(deltaX)
    const absY = Math.abs(deltaY)

    if (absY > absX && deltaY > SWIPE_THRESHOLD && velocityY > SWIPE_VELOCITY_THRESHOLD) {
      onSwipeDown?.()
    } else if (absX > absY) {
      if (deltaX > SWIPE_THRESHOLD && velocityX > SWIPE_VELOCITY_THRESHOLD) {
        onSwipeRight?.()
      } else if (deltaX < -SWIPE_THRESHOLD && velocityX > SWIPE_VELOCITY_THRESHOLD) {
        onSwipeLeft?.()
      }
    }
  }, [onSwipeLeft, onSwipeRight, onSwipeDown])

  return { handleTouchStart, handleTouchEnd }
}

import { useState, useEffect, useMemo, useCallback } from 'react'
import ProgressBar from '../ProgressBar/ProgressBar'
import { useStoryTimer } from '../../hooks/useStoryTimer'
import { useSwipeGesture } from '../../hooks/useSwipeGesture'
import { useImagePreloader } from '../../hooks/useImagePreloader'
import './StoryViewer.css'

function StoryViewer({
  user,
  currentStoryIndex,
  onClose,
  onNext,
  onPrevious,
  canGoPrevious,
  canGoNext
}) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [direction, setDirection] = useState('forward')

  const currentStory = user.stories[currentStoryIndex]

  // Unique key per story — drives timer reset
  const storyKey = `${user.id}-${currentStoryIndex}`

  // Reset imageLoaded on every story change
  useEffect(() => {
    setImageLoaded(false)
  }, [storyKey])

  const imagesToPreload = useMemo(() => {
    const images = []
    if (currentStoryIndex > 0) images.push(user.stories[currentStoryIndex - 1].image)
    images.push(currentStory.image)
    if (currentStoryIndex < user.stories.length - 1) images.push(user.stories[currentStoryIndex + 1].image)
    return images
  }, [user.stories, currentStoryIndex, currentStory.image])

  const preloadedImages = useImagePreloader(imagesToPreload)

  useEffect(() => {
    if (preloadedImages.has(currentStory.image)) {
      setImageLoaded(true)
    }
  }, [preloadedImages, currentStory.image])

  useEffect(() => {
    setIsVisible(true)
    return () => setIsVisible(false)
  }, [])

  const handleComplete = useCallback(() => {
    if (canGoNext) {
      setDirection('forward')
      onNext()
    } else {
      onClose()
    }
  }, [canGoNext, onNext, onClose])

  const { progress } = useStoryTimer({
    onComplete: handleComplete,
    isPaused,
    isReady: imageLoaded,
    storyKey
  })

  const handleTap = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const width = rect.width
    if (x < width / 3 && canGoPrevious) {
      setDirection('backward')
      onPrevious()
    } else if (x > (width * 2) / 3) {
      setDirection('forward')
      onNext()
    }
  }, [canGoPrevious, onPrevious, onNext])

  const handleMouseDown = useCallback(() => setIsPaused(true), [])
  const handleMouseUp = useCallback(() => setIsPaused(false), [])

  const { handleTouchStart, handleTouchEnd } = useSwipeGesture({
    onSwipeLeft: useCallback(() => { setDirection('forward'); onNext() }, [onNext]),
    onSwipeRight: useCallback(() => {
      if (canGoPrevious) { setDirection('backward'); onPrevious() }
    }, [canGoPrevious, onPrevious]),
    onSwipeDown: onClose
  })

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowLeft':
          if (canGoPrevious) { setDirection('backward'); onPrevious() }
          break
        case 'ArrowRight':
          setDirection('forward'); onNext()
          break
        case 'Escape':
          onClose()
          break
        case ' ':
          e.preventDefault()
          setIsPaused(p => !p)
          break
        default: break
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [canGoPrevious, onPrevious, onNext, onClose])

  return (
    <div
      className={`story-viewer ${isVisible ? 'story-viewer-visible' : ''}`}
      role="dialog"
      aria-label={`${user.username}'s story`}
      aria-modal="true"
    >
      <div className="story-viewer-overlay" onClick={onClose} />

      <div className={`story-viewer-content story-transition-${direction}`}>
        <div className="story-header">
          <div className="story-progress-bars">
            {user.stories.map((_, index) => (
              <ProgressBar
                key={index}
                progress={
                  index < currentStoryIndex ? 100 :
                  index === currentStoryIndex ? progress : 0
                }
              />
            ))}
          </div>

          <div className="story-user-info">
            <img src={user.avatar} alt="" className="story-user-avatar" />
            <span className="story-user-name">{user.username}</span>
            <span className="story-timestamp">{currentStory.timestamp}</span>
            <button
              className="story-close-btn"
              onClick={onClose}
              aria-label="Close story"
              type="button"
            >
              ×
            </button>
          </div>
        </div>

        <div
          className="story-content"
          onClick={handleTap}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={(e) => { handleTouchStart(e); setIsPaused(true) }}
          onTouchEnd={(e) => { handleTouchEnd(e); setIsPaused(false) }}
        >
          {!imageLoaded && (
            <div className="story-loading">
              <div className="story-spinner" />
            </div>
          )}

          <img
            key={storyKey}
            src={currentStory.image}
            alt={`Story by ${user.username}`}
            className="story-image"
            onLoad={() => setImageLoaded(true)}
            style={{ opacity: imageLoaded ? 1 : 0 }}
          />

          {isPaused && (
            <div className="story-paused-indicator" aria-live="polite">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect x="14" y="12" width="6" height="24" rx="1" fill="white" opacity="0.9" />
                <rect x="28" y="12" width="6" height="24" rx="1" fill="white" opacity="0.9" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StoryViewer

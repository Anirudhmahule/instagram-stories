import { useRef, useState, useEffect, memo } from 'react'
import StoryItem from '../StoryItem/StoryItem'
import './StoryList.css'

const StoryList = memo(function StoryList({ users, onStoryClick }) {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  const checkScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll)
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [])

  const scrollBy = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 240, behavior: 'smooth' })
  }

  const wrapperClass = [
    'story-list-wrapper',
    canScrollLeft ? 'can-scroll-left' : '',
    canScrollRight ? 'can-scroll-right' : '',
  ].join(' ').trim()

  return (
    <div className={wrapperClass} role="region" aria-label="Stories">
      {!isMobile && canScrollLeft && (
        <button
          className="story-scroll-btn story-scroll-btn--left"
          onClick={() => scrollBy(-1)}
          aria-label="Scroll left"
          type="button"
        >
          ‹
        </button>
      )}

      <div className="story-list" ref={scrollRef}>
        {users.map(user => (
          <StoryItem
            key={user.id}
            user={user}
            onClick={() => onStoryClick(user.id)}
          />
        ))}
      </div>

      {!isMobile && canScrollRight && (
        <button
          className="story-scroll-btn story-scroll-btn--right"
          onClick={() => scrollBy(1)}
          aria-label="Scroll right"
          type="button"
        >
          ›
        </button>
      )}
    </div>
  )
})

export default StoryList

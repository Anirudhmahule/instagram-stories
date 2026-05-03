import { useState, memo } from 'react'
import './StoryItem.css'

const StoryItem = memo(function StoryItem({ user, onClick }) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <button 
      className="story-item" 
      onClick={onClick}
      aria-label={`View ${user.username}'s story`}
      type="button"
    >
      <div className="story-avatar-container">
        <div className="story-avatar-ring">
          <div className="story-avatar">
            {!imageLoaded && <div className="story-avatar-placeholder" />}
            <img
              src={user.avatar}
              alt=""
              onLoad={() => setImageLoaded(true)}
              style={{ opacity: imageLoaded ? 1 : 0 }}
            />
          </div>
        </div>
      </div>
      <span className="story-username">{user.username}</span>
    </button>
  )
})

export default StoryItem

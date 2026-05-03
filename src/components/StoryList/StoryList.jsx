import { memo } from 'react'
import StoryItem from '../StoryItem/StoryItem'
import './StoryList.css'

const StoryList = memo(function StoryList({ users, onStoryClick }) {
  return (
    <div className="story-list-container" role="region" aria-label="Stories">
      <div className="story-list">
        {users.map(user => (
          <StoryItem
            key={user.id}
            user={user}
            onClick={() => onStoryClick(user.id)}
          />
        ))}
      </div>
    </div>
  )
})

export default StoryList

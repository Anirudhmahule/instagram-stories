import { useState, useCallback, useMemo } from 'react'
import StoryList from './components/StoryList/StoryList'
import StoryViewer from './components/StoryViewer/StoryViewer'
import storiesData from './data/stories.json'
import './App.css'

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0)

  const handleStoryClick = useCallback((userId) => {
    const user = storiesData.find(u => u.id === userId)
    if (user) {
      setCurrentUser(user)
      setCurrentStoryIndex(0)
    }
  }, [])

  const handleClose = useCallback(() => {
    setCurrentUser(null)
    setCurrentStoryIndex(0)
  }, [])

  const handleNext = useCallback(() => {
    if (!currentUser) return
    
    if (currentStoryIndex < currentUser.stories.length - 1) {
      setCurrentStoryIndex(prev => prev + 1)
    } else {
      const currentUserIndex = storiesData.findIndex(u => u.id === currentUser.id)
      if (currentUserIndex < storiesData.length - 1) {
        const nextUser = storiesData[currentUserIndex + 1]
        setCurrentUser(nextUser)
        setCurrentStoryIndex(0)
      } else {
        handleClose()
      }
    }
  }, [currentUser, currentStoryIndex, handleClose])

  const handlePrevious = useCallback(() => {
    if (!currentUser) return
    
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prev => prev - 1)
    } else {
      const currentUserIndex = storiesData.findIndex(u => u.id === currentUser.id)
      if (currentUserIndex > 0) {
        const prevUser = storiesData[currentUserIndex - 1]
        setCurrentUser(prevUser)
        setCurrentStoryIndex(prevUser.stories.length - 1)
      }
    }
  }, [currentUser, currentStoryIndex])

  const canGoPrevious = useMemo(() => {
    if (!currentUser) return false
    if (currentStoryIndex > 0) return true
    const currentUserIndex = storiesData.findIndex(u => u.id === currentUser.id)
    return currentUserIndex > 0
  }, [currentUser, currentStoryIndex])

  const canGoNext = useMemo(() => {
    if (!currentUser) return false
    if (currentStoryIndex < currentUser.stories.length - 1) return true
    const currentUserIndex = storiesData.findIndex(u => u.id === currentUser.id)
    return currentUserIndex < storiesData.length - 1
  }, [currentUser, currentStoryIndex])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Instagram Stories</h1>
      </header>
      
      <StoryList 
        users={storiesData} 
        onStoryClick={handleStoryClick}
      />

      {currentUser && (
        <StoryViewer
          user={currentUser}
          currentStoryIndex={currentStoryIndex}
          onClose={handleClose}
          onNext={handleNext}
          onPrevious={handlePrevious}
          canGoPrevious={canGoPrevious}
          canGoNext={canGoNext}
        />
      )}
    </div>
  )
}

export default App

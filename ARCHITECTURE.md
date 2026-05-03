# Architecture Documentation

## Overview

This Instagram Stories clone is built with a focus on performance, maintainability, and user experience. The architecture follows React best practices with custom hooks for business logic separation.

## Design Principles

1. **Separation of Concerns** - UI components separate from business logic
2. **Performance First** - Memoization, preloading, and efficient rendering
3. **Mobile-First** - Touch gestures and responsive design
4. **Accessibility** - ARIA labels, keyboard navigation, screen reader support
5. **Clean Code** - Readable, maintainable, and well-documented

## Component Hierarchy

```
App
├── StoryList
│   └── StoryItem (multiple)
└── StoryViewer (conditional)
    └── ProgressBar (multiple)
```

## State Management

### App Level State
- `currentUser` - Currently viewing user's stories
- `currentStoryIndex` - Index of current story within user's stories

### Derived State
- `canGoPrevious` - Computed from current position
- `canGoNext` - Computed from current position

### Local Component State
- `imageLoaded` - Image loading status
- `isPaused` - Playback pause state
- `isVisible` - Animation trigger
- `direction` - Transition direction (forward/backward)

## Custom Hooks

### useStoryTimer
**Purpose**: Manages story playback timing with pause/resume capability

**Parameters**:
- `onComplete` - Callback when story completes
- `isPaused` - Pause state
- `isReady` - Whether to start timer (image loaded)

**Returns**:
- `progress` - Current progress (0-100)
- `reset` - Function to reset timer

**Implementation Details**:
- Uses `requestAnimationFrame` for smooth 60fps updates
- Tracks elapsed time with `Date.now()`
- Handles pause by storing elapsed time
- Automatic cleanup on unmount

### useSwipeGesture
**Purpose**: Detects swipe gestures for navigation

**Parameters**:
- `onSwipeLeft` - Callback for left swipe
- `onSwipeRight` - Callback for right swipe
- `onSwipeDown` - Callback for down swipe

**Returns**:
- `handleTouchStart` - Touch start handler
- `handleTouchEnd` - Touch end handler

**Implementation Details**:
- Calculates swipe distance and velocity
- Configurable thresholds (50px, 0.3 velocity)
- Distinguishes between horizontal and vertical swipes

### useImagePreloader
**Purpose**: Preloads images to prevent loading delays

**Parameters**:
- `imageUrls` - Array of image URLs to preload

**Returns**:
- `loadedImages` - Set of successfully loaded image URLs

**Implementation Details**:
- Creates Image objects for preloading
- Tracks loading state in a Set
- Handles both success and error cases

## Performance Optimizations

### 1. Memoization
- `React.memo` on StoryList, StoryItem, ProgressBar
- `useCallback` for event handlers
- `useMemo` for computed values and image lists

### 2. Image Preloading
- Preloads current + adjacent images
- Prevents flicker during navigation
- Seamless transitions

### 3. Efficient Rendering
- Progress bar uses `will-change: width` for GPU acceleration
- `requestAnimationFrame` for smooth animations
- Minimal re-renders through proper dependency arrays

### 4. Timer Management
- Single timer using `requestAnimationFrame`
- Proper cleanup in useEffect
- No memory leaks

### 5. Event Handling
- Passive event listeners where possible
- Debounced/throttled where needed
- Proper cleanup of event listeners

## Data Flow

### Story Selection Flow
```
User clicks StoryItem
  → App.handleStoryClick(userId)
  → Sets currentUser and currentStoryIndex
  → StoryViewer renders
  → useImagePreloader loads images
  → useStoryTimer starts when image ready
```

### Navigation Flow
```
User taps/swipes
  → StoryViewer.handleTap/handleSwipe
  → App.handleNext/handlePrevious
  → Updates currentStoryIndex or currentUser
  → StoryViewer re-renders with new story
  → useStoryTimer resets
  → Smooth transition animation
```

### Pause/Resume Flow
```
User holds touch/mouse
  → setIsPaused(true)
  → useStoryTimer pauses (stores elapsed time)
  → Pause indicator shows
  
User releases
  → setIsPaused(false)
  → useStoryTimer resumes from stored time
  → Pause indicator hides
```

## File Structure

```
instagram-stories/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── StoryList/
│   │   │   ├── StoryList.jsx      # Horizontal scroll container
│   │   │   └── StoryList.css      # List styles
│   │   ├── StoryItem/
│   │   │   ├── StoryItem.jsx      # Individual avatar
│   │   │   └── StoryItem.css      # Avatar styles with gradient ring
│   │   ├── StoryViewer/
│   │   │   ├── StoryViewer.jsx    # Full-screen viewer (main logic)
│   │   │   └── StoryViewer.css    # Viewer styles with animations
│   │   └── ProgressBar/
│   │       ├── ProgressBar.jsx    # Single progress segment
│   │       └── ProgressBar.css    # Progress bar styles
│   ├── hooks/
│   │   ├── useStoryTimer.js       # Timer logic
│   │   ├── useSwipeGesture.js     # Gesture detection
│   │   └── useImagePreloader.js   # Image preloading
│   ├── data/
│   │   └── stories.json           # Story data
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # App styles
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML template
├── vite.config.js                 # Vite configuration
├── package.json                   # Dependencies
├── README.md                      # User documentation
└── ARCHITECTURE.md                # This file
```

## Styling Strategy

### CSS Organization
- Component-scoped CSS files
- BEM-like naming convention
- Mobile-first media queries
- CSS custom properties for theming

### Animation Strategy
- CSS transitions for simple animations
- CSS keyframe animations for complex sequences
- `will-change` for performance-critical animations
- Respects `prefers-reduced-motion`

### Responsive Design
- Mobile-first approach
- Breakpoint at 768px
- Touch-optimized tap targets (min 44x44px)
- Flexible layouts with flexbox

## Accessibility Features

### ARIA Attributes
- `role="dialog"` on StoryViewer
- `role="region"` on StoryList
- `role="progressbar"` on ProgressBar
- `aria-label` on interactive elements
- `aria-modal="true"` on viewer

### Keyboard Navigation
- Arrow keys for navigation
- Escape to close
- Space to pause/resume
- Tab navigation with focus indicators

### Screen Reader Support
- Descriptive labels
- Live regions for dynamic content
- Semantic HTML structure

### Visual Accessibility
- High contrast text
- Focus indicators
- No color-only information
- Reduced motion support

## Browser Compatibility

### Modern Features Used
- ES6+ syntax (arrow functions, destructuring, etc.)
- React Hooks
- CSS Grid and Flexbox
- CSS custom properties
- requestAnimationFrame
- Touch events

### Polyfills Not Required
- Vite handles transpilation
- Modern browser targets only

## Testing Strategy

### Manual Testing Checklist
- [ ] Story list scrolls horizontally
- [ ] Clicking avatar opens viewer
- [ ] Stories auto-advance after 5 seconds
- [ ] Tap left/right navigates correctly
- [ ] Swipe gestures work on mobile
- [ ] Hold to pause works
- [ ] Progress bars animate smoothly
- [ ] Images preload without flicker
- [ ] Keyboard navigation works
- [ ] Accessibility features work
- [ ] Responsive on all screen sizes

### Performance Testing
- [ ] No memory leaks (check DevTools)
- [ ] Smooth 60fps animations
- [ ] Fast image loading
- [ ] No unnecessary re-renders

## Future Improvements

### Features
- Video story support
- Story replies and reactions
- Multiple story rings (seen/unseen states)
- Story creation interface
- Share functionality

### Technical
- TypeScript migration
- Unit tests with Vitest
- E2E tests with Playwright
- Storybook for component documentation
- Performance monitoring
- Error boundary implementation
- Service worker for offline support

### UX
- Haptic feedback on mobile
- Sound effects
- Story insights/analytics
- Custom story durations
- Story highlights

## Deployment

### Build Process
```bash
npm run build
```

### Optimization
- Vite handles code splitting
- Image optimization recommended
- CDN for static assets
- Gzip/Brotli compression

### Environment Variables
- None required for demo
- Add API endpoints for production

## Maintenance

### Code Quality
- ESLint for linting
- Prettier for formatting
- Regular dependency updates
- Security audits

### Documentation
- Keep README updated
- Document new features
- Update architecture docs
- Maintain changelog

## Contributing Guidelines

1. Follow existing code style
2. Write descriptive commit messages
3. Test on multiple devices
4. Update documentation
5. Ensure accessibility compliance

# Quick Start Guide

Get the Instagram Stories clone running in under 2 minutes!

## Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

## Installation

```bash
# Navigate to project directory
cd instagram-stories

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

## First Steps

### 1. View Stories
- Click any circular avatar in the horizontal list
- The story viewer opens in fullscreen

### 2. Navigate Stories
**Desktop:**
- Click left side → previous story
- Click right side → next story
- Hold mouse → pause
- Press Escape → close
- Arrow keys → navigate
- Spacebar → pause/resume

**Mobile:**
- Tap left side → previous story
- Tap right side → next story
- Hold touch → pause
- Swipe left → next story
- Swipe right → previous story
- Swipe down → close

### 3. Auto-Play
- Stories automatically advance every 5 seconds
- Progress bars at the top show timing
- Viewer closes automatically after last story

## Project Structure

```
instagram-stories/
├── src/
│   ├── components/        # React components
│   ├── hooks/            # Custom React hooks
│   ├── data/             # Story data (JSON)
│   └── App.jsx           # Main app
├── README.md             # Full documentation
├── ARCHITECTURE.md       # Technical details
└── package.json          # Dependencies
```

## Customization

### Add Your Own Stories

Edit `src/data/stories.json`:

```json
[
  {
    "id": 1,
    "username": "your_username",
    "avatar": "https://your-avatar-url.jpg",
    "stories": [
      {
        "id": 101,
        "image": "https://your-story-image.jpg",
        "timestamp": "2h ago"
      }
    ]
  }
]
```

### Adjust Story Duration

Edit `src/hooks/useStoryTimer.js`:

```javascript
const STORY_DURATION = 5000 // Change to desired milliseconds
```

### Modify Swipe Sensitivity

Edit `src/hooks/useSwipeGesture.js`:

```javascript
const SWIPE_THRESHOLD = 50 // Distance in pixels
const SWIPE_VELOCITY_THRESHOLD = 0.3 // Speed threshold
```

## Build for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

Build output goes to `dist/` directory.

## Troubleshooting

### Port Already in Use
```bash
# Vite will automatically try the next available port
# Or specify a custom port:
npm run dev -- --port 3000
```

### Images Not Loading
- Check internet connection (images load from external URLs)
- Verify URLs in `stories.json` are accessible
- Check browser console for CORS errors

### Gestures Not Working
- Ensure you're testing on a touch device or using browser dev tools device emulation
- Check that touch events aren't being blocked by browser extensions

## Features Checklist

- ✅ Horizontal scrollable story list
- ✅ Full-screen story viewer
- ✅ Auto-advance (5 seconds)
- ✅ Tap navigation (left/right)
- ✅ Swipe gestures (mobile)
- ✅ Press-and-hold to pause
- ✅ Keyboard navigation
- ✅ Progress bars
- ✅ Image preloading
- ✅ Smooth animations
- ✅ Loading states
- ✅ Accessibility support

## Next Steps

1. Read [README.md](README.md) for full feature list
2. Check [ARCHITECTURE.md](ARCHITECTURE.md) for technical details
3. Customize story data in `src/data/stories.json`
4. Explore the code in `src/components/`
5. Try building your own features!

## Need Help?

- Check the browser console for errors
- Verify Node.js version: `node --version` (should be 16+)
- Clear browser cache and reload
- Try incognito/private browsing mode

## Performance Tips

- Use optimized images (WebP format recommended)
- Keep story count reasonable (< 50 stories total)
- Test on actual mobile devices for best experience
- Use Chrome DevTools Performance tab to profile

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

Enjoy building with Instagram Stories! 🚀

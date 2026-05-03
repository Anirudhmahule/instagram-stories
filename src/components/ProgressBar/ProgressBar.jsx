import { memo } from 'react'
import './ProgressBar.css'

const ProgressBar = memo(function ProgressBar({ progress }) {
  return (
    <div className="progress-bar" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
      <div 
        className="progress-bar-fill"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
})

export default ProgressBar

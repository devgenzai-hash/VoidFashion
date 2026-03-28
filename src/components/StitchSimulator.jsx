import { useState } from 'react'
import { stitchTypes } from '../data/patterns'
import './StitchSimulator.css'

export default function StitchSimulator() {
  const [selectedStitch, setSelectedStitch] = useState(stitchTypes[0])
  const [currentStep, setCurrentStep] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [isAnimating, setIsAnimating] = useState(false)

  const renderStitchVisualization = (stitch) => {
    const svgWidth = 400
    const svgHeight = 120
    const scale = 8
    const offsetY = 50

    // Create path from pattern points
    let pathD = ''
    const points = stitch.pattern || []
    if (points.length > 0) {
      pathD = `M ${points[0][0] * scale + 40} ${points[0][1] * scale + offsetY}`
      for (let i = 1; i < points.length; i++) {
        pathD += ` L ${points[i][0] * scale + 40} ${points[i][1] * scale + offsetY}`
      }
    }

    // Create repeated pattern
    const repeats = 3
    let fullPath = ''
    for (let r = 0; r < repeats; r++) {
      const offsetX = r * points[points.length - 1][0] * scale
      if (points.length > 0) {
        fullPath += `M ${points[0][0] * scale + 40 + offsetX} ${points[0][1] * scale + offsetY} `
        for (let i = 1; i < points.length; i++) {
          fullPath += `L ${points[i][0] * scale + 40 + offsetX} ${points[i][1] * scale + offsetY} `
        }
      }
    }

    return (
      <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="stitch-svg">
        {/* Fabric background */}
        <rect x="0" y="0" width={svgWidth} height={svgHeight} fill="#f5f0e8" rx="8" />

        {/* Fabric line */}
        <line
          x1="20"
          y1={offsetY}
          x2={svgWidth - 20}
          y2={offsetY}
          stroke="#ddd"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <text x="10" y={offsetY - 8} fontSize="8" fill="#999">fabric edge</text>

        {/* Stitch pattern */}
        <path
          d={fullPath}
          fill="none"
          stroke="var(--color-crimson)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={isAnimating ? 'stitch-animate' : ''}
          style={{
            strokeDasharray: isAnimating ? '1000' : 'none',
            strokeDashoffset: isAnimating ? '1000' : '0',
            animation: isAnimating ? `drawStitch ${3 / speed}s linear forwards` : 'none'
          }}
        />

        {/* Needle indicator */}
        {isAnimating && (
          <circle
            cx={points[0][0] * scale + 40}
            cy={points[0][1] * scale + offsetY}
            r="4"
            fill="var(--color-midnight)"
            className="needle-dot"
          />
        )}

        {/* Stitch direction arrow */}
        <defs>
          <marker id="stitch-arrow" markerWidth="6" markerHeight="4" refX="6" refY="2" orient="auto">
            <polygon points="0 0, 6 2, 0 4" fill="#999" />
          </marker>
        </defs>
        <line
          x1="20"
          y1={svgHeight - 15}
          x2={svgWidth - 40}
          y2={svgHeight - 15}
          stroke="#999"
          strokeWidth="1"
          markerEnd="url(#stitch-arrow)"
        />
        <text x={svgWidth / 2} y={svgHeight - 5} textAnchor="middle" fontSize="8" fill="#999">direction of stitching →</text>
      </svg>
    )
  }

  const getDifficultyStars = (level) => {
    return '★'.repeat(level) + '☆'.repeat(5 - level)
  }

  return (
    <div className="stitch-simulator">
      <div className="stitch-sidebar">
        <h4>🪡 Stitch Library</h4>
        <div className="stitch-list">
          {stitchTypes.map(stitch => (
            <button
              key={stitch.id}
              className={`stitch-item ${selectedStitch.id === stitch.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedStitch(stitch)
                setCurrentStep(0)
                setIsAnimating(false)
              }}
            >
              <span className="stitch-name">{stitch.name}</span>
              <span className="stitch-diff">{getDifficultyStars(stitch.difficulty)}</span>
              <span className="stitch-cat">{stitch.category}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="stitch-main">
        <div className="stitch-header">
          <h3>{selectedStitch.name}</h3>
          <div className="stitch-meta">
            <span className="badge badge-beginner">{selectedStitch.category}</span>
            <span className="stitch-difficulty">
              Difficulty: {getDifficultyStars(selectedStitch.difficulty)}
            </span>
          </div>
          <p>{selectedStitch.description}</p>
        </div>

        <div className="stitch-visualization">
          {renderStitchVisualization(selectedStitch)}
          <div className="viz-controls">
            <button
              className="btn btn-sm btn-primary"
              onClick={() => setIsAnimating(!isAnimating)}
            >
              {isAnimating ? '⏸ Pause' : '▶ Animate'}
            </button>
            <div className="speed-control">
              <label>Speed:</label>
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.5"
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
              />
              <span>{speed}x</span>
            </div>
          </div>
        </div>

        <div className="stitch-steps">
          <h4>Step-by-Step Guide</h4>
          <div className="steps-list">
            {selectedStitch.steps.map((step, idx) => (
              <div
                key={idx}
                className={`stitch-step ${currentStep === idx ? 'active' : ''} ${idx < currentStep ? 'completed' : ''}`}
                onClick={() => setCurrentStep(idx)}
              >
                <div className="step-circle">
                  {idx < currentStep ? '✓' : idx + 1}
                </div>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <div className="step-nav">
            <button
              className="btn btn-sm btn-secondary"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep(prev => prev - 1)}
            >
              ← Previous
            </button>
            <button
              className="btn btn-sm btn-primary"
              disabled={currentStep === selectedStitch.steps.length - 1}
              onClick={() => setCurrentStep(prev => prev + 1)}
            >
              Next →
            </button>
          </div>
        </div>

        <div className="stitch-uses">
          <h4>Common Uses</h4>
          <div className="use-chips">
            {selectedStitch.uses.map((use, idx) => (
              <span key={idx} className="use-chip">{use}</span>
            ))}
          </div>
        </div>

        <div className="stitch-tip">
          <h4>💡 Pro Tip</h4>
          <p>
            {selectedStitch.id === 'running' && 'For gathering, use a longer stitch length and leave the thread unknotted at the end. Pull to gather the fabric evenly.'}
            {selectedStitch.id === 'backstitch' && 'Keep your stitches small and even (2-3mm) for the strongest seam. This stitch is your best friend for hand-sewn repairs.'}
            {selectedStitch.id === 'slip-stitch' && 'The key to invisible slip stitches is picking up only 1-2 threads of the flat fabric. The less fabric you catch, the less visible the stitch.'}
            {selectedStitch.id === 'blanket' && 'Keep your loops even by using your thumbnail as a spacer between stitches. Consistent spacing is what makes this stitch beautiful.'}
            {selectedStitch.id === 'cross-stitch' && 'Always make sure all your top stitches slant in the same direction. This consistency is what creates the neat, professional look.'}
            {selectedStitch.id === 'catch-stitch' && 'This is the go-to stitch for hemming stretchy fabrics. The crossed pattern allows the hem to flex without breaking the thread.'}
          </p>
        </div>
      </div>
    </div>
  )
}

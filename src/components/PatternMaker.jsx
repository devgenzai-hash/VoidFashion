import { useState, useRef, useEffect } from 'react'
import { patternTemplates } from '../data/patterns'
import './PatternMaker.css'

export default function PatternMaker({ patternType = 'bodice' }) {
  const svgRef = useRef(null)
  const [activeTemplate, setActiveTemplate] = useState(patternType)
  const [zoom, setZoom] = useState(1)
  const [showLabels, setShowLabels] = useState(true)
  const [showGrain, setShowGrain] = useState(true)
  const [showMeasurements, setShowMeasurements] = useState(true)
  const [selectedPoint, setSelectedPoint] = useState(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [customPoints, setCustomPoints] = useState(null)
  const [step, setStep] = useState(0)

  const template = patternTemplates[activeTemplate]

  useEffect(() => {
    setCustomPoints(null)
    setStep(0)
    setSelectedPoint(null)
  }, [activeTemplate])

  const currentPieces = customPoints || template?.pieces || []

  const handlePointDrag = (pieceIdx, pointIdx, e) => {
    if (!svgRef.current) return
    const svg = svgRef.current
    const rect = svg.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 650
    const y = ((e.clientY - rect.top) / rect.height) * 450

    const updated = JSON.parse(JSON.stringify(currentPieces))
    updated[pieceIdx].points[pointIdx] = {
      ...updated[pieceIdx].points[pointIdx],
      x: Math.round(x),
      y: Math.round(y)
    }
    setCustomPoints(updated)
  }

  const renderPatternPiece = (piece, pieceIdx) => {
    const points = piece.points
    if (!points || points.length === 0) return null

    // Build path
    let pathD = `M ${points[0].x} ${points[0].y}`
    for (let i = 1; i < points.length; i++) {
      const curve = piece.curves?.find(c => c.from === i - 1 && c.to === i)
      if (curve && curve.control) {
        pathD += ` Q ${curve.control.x} ${curve.control.y} ${points[i].x} ${points[i].y}`
      } else {
        pathD += ` L ${points[i].x} ${points[i].y}`
      }
    }
    // Close back to first point
    const lastCurve = piece.curves?.find(c => c.to === 0 && c.from === points.length - 1)
    if (lastCurve && lastCurve.control) {
      pathD += ` Q ${lastCurve.control.x} ${lastCurve.control.y} ${points[0].x} ${points[0].y}`
    } else {
      pathD += ' Z'
    }

    return (
      <g key={pieceIdx} className="pattern-piece">
        {/* Fill */}
        <path
          d={pathD}
          fill="rgba(245, 230, 211, 0.5)"
          stroke="var(--color-midnight)"
          strokeWidth="1.5"
        />

        {/* Seam allowance (dashed outer line) */}
        <path
          d={pathD}
          fill="none"
          stroke="var(--color-silver)"
          strokeWidth="0.5"
          strokeDasharray="4 3"
          transform={`translate(0, 0) scale(1.03)`}
          style={{ transformOrigin: 'center' }}
        />

        {/* Grain line */}
        {showGrain && piece.grainLine && (
          <g className="grain-line">
            <line
              x1={piece.grainLine.start.x}
              y1={piece.grainLine.start.y}
              x2={piece.grainLine.end.x}
              y2={piece.grainLine.end.y}
              stroke="var(--color-crimson)"
              strokeWidth="1"
              markerEnd="url(#arrowhead)"
              markerStart="url(#arrowhead-start)"
            />
          </g>
        )}

        {/* Points */}
        {points.map((point, idx) => (
          <g key={idx}>
            <circle
              cx={point.x}
              cy={point.y}
              r={selectedPoint?.piece === pieceIdx && selectedPoint?.point === idx ? 6 : 4}
              fill={selectedPoint?.piece === pieceIdx && selectedPoint?.point === idx ? 'var(--color-crimson)' : 'var(--color-midnight)'}
              stroke="white"
              strokeWidth="1.5"
              className="pattern-point"
              style={{ cursor: 'move' }}
              onMouseDown={(e) => {
                e.preventDefault()
                setSelectedPoint({ piece: pieceIdx, point: idx })
                const moveHandler = (me) => handlePointDrag(pieceIdx, idx, me)
                const upHandler = () => {
                  window.removeEventListener('mousemove', moveHandler)
                  window.removeEventListener('mouseup', upHandler)
                }
                window.addEventListener('mousemove', moveHandler)
                window.addEventListener('mouseup', upHandler)
              }}
            />
            {showLabels && (
              <text
                x={point.x + 8}
                y={point.y - 8}
                fontSize="8"
                fill="var(--color-smoke)"
                fontFamily="Inter"
              >
                {point.label?.split(' - ')[0] || `P${idx}`}
              </text>
            )}
          </g>
        ))}

        {/* Piece labels */}
        {showLabels && piece.labels && (
          <g>
            {piece.labels.map((label, idx) => {
              const centerX = points.reduce((s, p) => s + p.x, 0) / points.length
              const centerY = points.reduce((s, p) => s + p.y, 0) / points.length
              return (
                <text
                  key={idx}
                  x={centerX}
                  y={centerY + idx * 14 - 7}
                  textAnchor="middle"
                  fontSize={idx === 1 ? '11' : '8'}
                  fontWeight={idx === 1 ? '600' : '400'}
                  fill="var(--color-graphite)"
                  fontFamily="Inter"
                >
                  {label}
                </text>
              )
            })}
          </g>
        )}
      </g>
    )
  }

  return (
    <div className="pattern-maker">
      <div className="pattern-controls">
        <div className="pattern-tabs">
          {Object.keys(patternTemplates).map(key => (
            <button
              key={key}
              className={`pattern-tab ${activeTemplate === key ? 'active' : ''}`}
              onClick={() => setActiveTemplate(key)}
            >
              {patternTemplates[key].name}
            </button>
          ))}
        </div>

        <div className="pattern-options">
          <label className="pattern-toggle">
            <input type="checkbox" checked={showLabels} onChange={(e) => setShowLabels(e.target.checked)} />
            <span>Labels</span>
          </label>
          <label className="pattern-toggle">
            <input type="checkbox" checked={showGrain} onChange={(e) => setShowGrain(e.target.checked)} />
            <span>Grain Lines</span>
          </label>
          <label className="pattern-toggle">
            <input type="checkbox" checked={showMeasurements} onChange={(e) => setShowMeasurements(e.target.checked)} />
            <span>Measurements</span>
          </label>
          <div className="zoom-control">
            <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}>−</button>
            <span>{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(z => Math.min(2, z + 0.1))}>+</button>
          </div>
          {customPoints && (
            <button className="btn btn-sm btn-secondary" onClick={() => setCustomPoints(null)}>
              Reset Pattern
            </button>
          )}
        </div>
      </div>

      <div className="pattern-workspace">
        <div className="pattern-svg-container" style={{ transform: `scale(${zoom})` }}>
          <svg
            ref={svgRef}
            viewBox="0 0 650 450"
            className="pattern-svg"
          >
            <defs>
              <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="var(--color-crimson)" />
              </marker>
              <marker id="arrowhead-start" markerWidth="8" markerHeight="6" refX="0" refY="3" orient="auto-start-reverse">
                <polygon points="0 0, 8 3, 0 6" fill="var(--color-crimson)" />
              </marker>
              <pattern id="grid-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(200,200,200,0.3)" strokeWidth="0.5" />
              </pattern>
            </defs>

            {/* Grid background */}
            <rect width="650" height="450" fill="url(#grid-pattern)" />

            {/* Pattern pieces */}
            {currentPieces.map((piece, idx) => renderPatternPiece(piece, idx))}
          </svg>
        </div>

        <div className="pattern-instructions">
          <h4>📐 {template?.name || 'Pattern'}</h4>
          <p className="instruction-hint">Click and drag any point to modify the pattern</p>

          <div className="instruction-steps">
            {template?.instructions?.map((instruction, idx) => (
              <div
                key={idx}
                className={`instruction-step ${idx === step ? 'active' : ''} ${idx < step ? 'completed' : ''}`}
                onClick={() => setStep(idx)}
              >
                <div className="step-number">
                  {idx < step ? '✓' : idx + 1}
                </div>
                <span>{instruction}</span>
              </div>
            ))}
          </div>

          {selectedPoint && (
            <div className="point-info">
              <h5>Selected Point</h5>
              <p>{currentPieces[selectedPoint.piece]?.points[selectedPoint.point]?.label || 'Unknown'}</p>
              <p className="point-coords">
                X: {currentPieces[selectedPoint.piece]?.points[selectedPoint.point]?.x},
                Y: {currentPieces[selectedPoint.piece]?.points[selectedPoint.point]?.y}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

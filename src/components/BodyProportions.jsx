import { useState } from 'react'
import './BodyProportions.css'

const BODY_PARTS = {
  head: { label: 'Head', y: 0 },
  shoulders: { label: 'Shoulders', y: 1.5 },
  bust: { label: 'Bust Line', y: 2 },
  waist: { label: 'Waist', y: 3 },
  hip: { label: 'Hip', y: 4 },
  midThigh: { label: 'Mid-thigh', y: 5 },
  knee: { label: 'Knee', y: 6 },
  midCalf: { label: 'Mid-calf', y: 7 },
  ankle: { label: 'Ankle', y: 8 },
  floor: { label: 'Floor', y: 9 },
}

const BODY_SHAPES = [
  { id: 'hourglass', name: 'Hourglass', shoulder: 1.4, bust: 1.5, waist: 1, hip: 1.5, description: 'Balanced bust and hips with defined waist' },
  { id: 'pear', name: 'Pear', shoulder: 1.2, bust: 1.2, waist: 1, hip: 1.6, description: 'Hips wider than bust and shoulders' },
  { id: 'apple', name: 'Apple', shoulder: 1.3, bust: 1.4, waist: 1.4, hip: 1.3, description: 'Fuller middle with slimmer legs' },
  { id: 'rectangle', name: 'Rectangle', shoulder: 1.3, bust: 1.3, waist: 1.2, hip: 1.3, description: 'Similar measurements throughout' },
  { id: 'inverted', name: 'Inverted Triangle', shoulder: 1.6, bust: 1.5, waist: 1.1, hip: 1.2, description: 'Broader shoulders than hips' },
]

export default function BodyProportions({ mode = 'adult' }) {
  const [headCount, setHeadCount] = useState(9)
  const [bodyShape, setBodyShape] = useState(BODY_SHAPES[0])
  const [showMeasurementLines, setShowMeasurementLines] = useState(true)
  const [selectedPart, setSelectedPart] = useState(null)
  const [figureType, setFigureType] = useState('fashion')

  const svgWidth = 400
  const svgHeight = 550
  const headHeight = (svgHeight - 60) / headCount
  const centerX = svgWidth / 2
  const startY = 30

  const baseWidth = 20
  const shoulderW = baseWidth * bodyShape.shoulder
  const bustW = baseWidth * bodyShape.bust
  const waistW = baseWidth * bodyShape.waist
  const hipW = baseWidth * bodyShape.hip

  const renderFigure = () => {
    const pts = {
      neckL: [centerX - 8, startY + headHeight],
      neckR: [centerX + 8, startY + headHeight],
      shoulderL: [centerX - shoulderW, startY + headHeight * 1.5],
      shoulderR: [centerX + shoulderW, startY + headHeight * 1.5],
      bustL: [centerX - bustW, startY + headHeight * 2],
      bustR: [centerX + bustW, startY + headHeight * 2],
      waistL: [centerX - waistW, startY + headHeight * 3],
      waistR: [centerX + waistW, startY + headHeight * 3],
      hipL: [centerX - hipW, startY + headHeight * 4],
      hipR: [centerX + hipW, startY + headHeight * 4],
      kneeL: [centerX - 12, startY + headHeight * 6],
      kneeR: [centerX + 12, startY + headHeight * 6],
      ankleL: [centerX - 8, startY + headHeight * 8.5],
      ankleR: [centerX + 8, startY + headHeight * 8.5],
      footL: [centerX - 12, startY + headHeight * 9],
      footR: [centerX + 12, startY + headHeight * 9],
    }

    return (
      <g className="figure-body">
        {/* Head */}
        <ellipse
          cx={centerX}
          cy={startY + headHeight * 0.45}
          rx={headHeight * 0.32}
          ry={headHeight * 0.45}
          fill="none"
          stroke="var(--color-midnight)"
          strokeWidth="1.5"
        />

        {/* Left body outline */}
        <path
          d={`
            M ${pts.neckL[0]} ${pts.neckL[1]}
            Q ${pts.shoulderL[0] - 5} ${pts.shoulderL[1] - 5} ${pts.shoulderL[0]} ${pts.shoulderL[1]}
            L ${centerX - shoulderW - 25} ${pts.shoulderL[1] + 5}
            Q ${pts.bustL[0] - 5} ${pts.bustL[1] - headHeight * 0.3} ${pts.bustL[0]} ${pts.bustL[1]}
            Q ${pts.waistL[0] + 3} ${(pts.bustL[1] + pts.waistL[1]) / 2} ${pts.waistL[0]} ${pts.waistL[1]}
            Q ${pts.hipL[0] - 3} ${(pts.waistL[1] + pts.hipL[1]) / 2} ${pts.hipL[0]} ${pts.hipL[1]}
            Q ${pts.hipL[0] + 3} ${(pts.hipL[1] + pts.kneeL[1]) / 2} ${pts.kneeL[0]} ${pts.kneeL[1]}
            Q ${pts.ankleL[0] + 2} ${(pts.kneeL[1] + pts.ankleL[1]) / 2} ${pts.ankleL[0]} ${pts.ankleL[1]}
            L ${pts.footL[0]} ${pts.footL[1]}
          `}
          fill="none"
          stroke="var(--color-midnight)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Right body outline */}
        <path
          d={`
            M ${pts.neckR[0]} ${pts.neckR[1]}
            Q ${pts.shoulderR[0] + 5} ${pts.shoulderR[1] - 5} ${pts.shoulderR[0]} ${pts.shoulderR[1]}
            L ${centerX + shoulderW + 25} ${pts.shoulderR[1] + 5}
            Q ${pts.bustR[0] + 5} ${pts.bustR[1] - headHeight * 0.3} ${pts.bustR[0]} ${pts.bustR[1]}
            Q ${pts.waistR[0] - 3} ${(pts.bustR[1] + pts.waistR[1]) / 2} ${pts.waistR[0]} ${pts.waistR[1]}
            Q ${pts.hipR[0] + 3} ${(pts.waistR[1] + pts.hipR[1]) / 2} ${pts.hipR[0]} ${pts.hipR[1]}
            Q ${pts.hipR[0] - 3} ${(pts.hipR[1] + pts.kneeR[1]) / 2} ${pts.kneeR[0]} ${pts.kneeR[1]}
            Q ${pts.ankleR[0] - 2} ${(pts.kneeR[1] + pts.ankleR[1]) / 2} ${pts.ankleR[0]} ${pts.ankleR[1]}
            L ${pts.footR[0]} ${pts.footR[1]}
          `}
          fill="none"
          stroke="var(--color-midnight)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Inner leg lines */}
        <line
          x1={centerX - 5} y1={startY + headHeight * 4}
          x2={centerX - 6} y2={startY + headHeight * 9}
          stroke="var(--color-midnight)" strokeWidth="1" opacity="0.5"
        />
        <line
          x1={centerX + 5} y1={startY + headHeight * 4}
          x2={centerX + 6} y2={startY + headHeight * 9}
          stroke="var(--color-midnight)" strokeWidth="1" opacity="0.5"
        />

        {/* Arms */}
        <path
          d={`M ${centerX - shoulderW - 25} ${pts.shoulderL[1] + 5}
              Q ${centerX - shoulderW - 30} ${startY + headHeight * 4} ${centerX - shoulderW - 15} ${startY + headHeight * 5.5}`}
          fill="none" stroke="var(--color-midnight)" strokeWidth="1.5"
        />
        <path
          d={`M ${centerX + shoulderW + 25} ${pts.shoulderR[1] + 5}
              Q ${centerX + shoulderW + 30} ${startY + headHeight * 4} ${centerX + shoulderW + 15} ${startY + headHeight * 5.5}`}
          fill="none" stroke="var(--color-midnight)" strokeWidth="1.5"
        />
      </g>
    )
  }

  return (
    <div className="body-proportions">
      <div className="bp-controls">
        <div className="bp-section">
          <h4>Figure Type</h4>
          <div className="bp-toggle-group">
            <button
              className={`bp-toggle ${figureType === 'fashion' ? 'active' : ''}`}
              onClick={() => { setFigureType('fashion'); setHeadCount(9) }}
            >
              Fashion (9-head)
            </button>
            <button
              className={`bp-toggle ${figureType === 'realistic' ? 'active' : ''}`}
              onClick={() => { setFigureType('realistic'); setHeadCount(7.5) }}
            >
              Realistic (7.5-head)
            </button>
            <button
              className={`bp-toggle ${figureType === 'child' ? 'active' : ''}`}
              onClick={() => { setFigureType('child'); setHeadCount(5) }}
            >
              Child (5-head)
            </button>
          </div>
        </div>

        <div className="bp-section">
          <h4>Body Shape</h4>
          <div className="shape-buttons">
            {BODY_SHAPES.map(shape => (
              <button
                key={shape.id}
                className={`shape-btn ${bodyShape.id === shape.id ? 'active' : ''}`}
                onClick={() => setBodyShape(shape)}
              >
                <span className="shape-icon">
                  {shape.id === 'hourglass' && '⏳'}
                  {shape.id === 'pear' && '🍐'}
                  {shape.id === 'apple' && '🍎'}
                  {shape.id === 'rectangle' && '▬'}
                  {shape.id === 'inverted' && '🔻'}
                </span>
                <span className="shape-name">{shape.name}</span>
              </button>
            ))}
          </div>
          <p className="shape-description">{bodyShape.description}</p>
        </div>

        <div className="bp-section">
          <label className="bp-checkbox">
            <input
              type="checkbox"
              checked={showMeasurementLines}
              onChange={(e) => setShowMeasurementLines(e.target.checked)}
            />
            <span>Show measurement lines</span>
          </label>
        </div>
      </div>

      <div className="bp-figure">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="figure-svg">
          {/* Center line */}
          <line
            x1={centerX}
            y1={startY}
            x2={centerX}
            y2={startY + headHeight * headCount}
            stroke="rgba(233, 69, 96, 0.15)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Head division lines */}
          {showMeasurementLines && [...Array(Math.ceil(headCount) + 1)].map((_, i) => {
            const y = startY + i * headHeight
            const partKey = Object.keys(BODY_PARTS).find(k => Math.abs(BODY_PARTS[k].y - i) < 0.5)
            const part = partKey ? BODY_PARTS[partKey] : null

            return (
              <g key={i}>
                <line
                  x1={30}
                  y1={y}
                  x2={svgWidth - 30}
                  y2={y}
                  stroke="rgba(200, 200, 220, 0.4)"
                  strokeWidth="0.5"
                  strokeDasharray="3 3"
                />
                <text
                  x={svgWidth - 28}
                  y={y + 4}
                  fontSize="8"
                  fill="var(--color-smoke)"
                  fontFamily="Inter"
                >
                  {i}
                </text>
                {part && (
                  <text
                    x={20}
                    y={y + 4}
                    fontSize="7"
                    fill="var(--color-crimson)"
                    fontFamily="Inter"
                    textAnchor="end"
                    className={`measurement-label ${selectedPart === partKey ? 'highlight' : ''}`}
                    onClick={() => setSelectedPart(partKey === selectedPart ? null : partKey)}
                    style={{ cursor: 'pointer' }}
                  >
                    {part.label}
                  </text>
                )}
              </g>
            )
          })}

          {/* Figure */}
          {renderFigure()}
        </svg>
      </div>

      <div className="bp-info">
        <div className="bp-info-card">
          <h4>📏 Proportions Guide</h4>
          <p>
            {figureType === 'fashion' && 'The 9-head fashion figure is the industry standard. The elongated proportions make garments appear more elegant and show design details better.'}
            {figureType === 'realistic' && 'The realistic 7.5-head figure represents average human proportions. Use this when designing for actual fit and comfort.'}
            {figureType === 'child' && 'Children have different proportions: larger heads relative to body, shorter limbs, and a higher waistline. Proportions vary significantly by age.'}
          </p>
        </div>
        <div className="bp-info-card">
          <h4>💡 Design Tips for {bodyShape.name} Shape</h4>
          <p>
            {bodyShape.id === 'hourglass' && 'Emphasize the defined waist with belts, wrap dresses, and fitted silhouettes. Both structured and fluid fabrics work well.'}
            {bodyShape.id === 'pear' && 'Draw attention upward with detailed necklines, statement shoulders, and brighter colors on top. A-line skirts and wide-leg pants balance proportions.'}
            {bodyShape.id === 'apple' && 'Empire waists, V-necklines, and structured fabrics that skim the midsection. Avoid clingy fabrics at the waist. Show off great legs.'}
            {bodyShape.id === 'rectangle' && 'Create curves with peplums, belted waists, and asymmetric designs. Ruffles and layering add dimension.'}
            {bodyShape.id === 'inverted' && 'Balance broader shoulders with volume below the waist: full skirts, wide-leg pants, hip-level details. Avoid shoulder pads.'}
          </p>
        </div>
      </div>
    </div>
  )
}

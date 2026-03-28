import { useState } from 'react'
import './DesignAnalyzer.css'

const DECODE_STEPS = [
  { key: 'D', title: 'Details', description: 'What details do you see? Buttons, zippers, pockets, seams, embellishments?', icon: '🔍', color: '#e94560' },
  { key: 'E', title: 'Edges', description: 'How are edges finished? Hems, bindings, facings, raw edges?', icon: '📐', color: '#f39c12' },
  { key: 'C', title: 'Construction', description: 'How is it put together? Seam types, order of assembly?', icon: '🔧', color: '#2ecc71' },
  { key: 'O', title: 'Outline', description: 'What is the silhouette? Fitted, loose, A-line, asymmetric?', icon: '👗', color: '#3498db' },
  { key: 'D2', title: 'Darts & Shaping', description: 'Where and how is the fabric shaped? Darts, tucks, gathers, seam shaping?', icon: '✂️', color: '#9b59b6' },
  { key: 'E2', title: 'Engineering', description: 'What internal structure exists? Interfacing, boning, padding, lining?', icon: '⚙️', color: '#1abc9c' },
]

const SAMPLE_DESIGNS = [
  {
    id: 'evening-gown',
    name: 'Red Carpet Evening Gown',
    description: 'A floor-length gown with draped bodice and high slit',
    analysis: {
      D: 'Draped neckline, high thigh slit, invisible zipper at back, possibly built-in corsetry hooks',
      E: 'Rolled hem at slit edge, faced neckline, weighted hem chain at bottom',
      C: 'Bodice draped and tacked, princess seams for fit, skirt attached at waist with gathering',
      O: 'Fitted through torso, column silhouette from hip down with dramatic slit',
      D2: 'Bust darts converted to draping, waist shaping through princess seams, no visible darts',
      E2: 'Internal boned corset, horsehair braid at hem, silk organza underlining'
    },
    patternPieces: ['Front bodice (2 draped panels)', 'Back bodice', 'Front skirt', 'Back skirt', 'Internal corset (6 panels)', 'Lining']
  },
  {
    id: 'tailored-blazer',
    name: 'Classic Tailored Blazer',
    description: 'A single-breasted two-button blazer with notch lapel',
    analysis: {
      D: 'Two-button closure, notch lapel, flap pockets, chest welt pocket, four decorative sleeve buttons',
      E: 'Topstitched edges, buttonhole on lapel, bound internal seams',
      C: 'Set-in sleeves, two-piece sleeves, center back seam with vent, front facing and lapel',
      O: 'Semi-fitted, structured shoulders, nipped waist, straight hip',
      D2: 'Front dart from waist, back shaping through center back seam and side seams, shoulder pads',
      E2: 'Fused or floating canvas in front, chest piece, shoulder pads, sleeve heads, full lining'
    },
    patternPieces: ['Front (with facing)', 'Side front', 'Back', 'Side back', 'Upper sleeve', 'Under sleeve', 'Upper collar', 'Under collar', 'Pocket flap', 'Pocket bag', 'Lining pieces (7)']
  },
  {
    id: 'wrap-dress',
    name: 'Classic Wrap Dress',
    description: 'A true-wrap dress with V-neckline and tie waist',
    analysis: {
      D: 'Wrap closure with interior tie and exterior tie, V-neckline, possibly a small snap at bust for security',
      E: 'Narrow hem, self-fabric ties, neckline finished with facing or bias binding',
      C: 'Bodice wraps across front, skirt has soft gathers or flare, set-in or raglan sleeve',
      O: 'Fitted at waist through tie, A-line or wrap-over skirt, fluid drape',
      D2: 'No darts needed — wrap creates bust shaping, waist defined by tie',
      E2: 'Minimal — possibly lightweight interfacing at neckline, small weight in hem'
    },
    patternPieces: ['Left front wrap', 'Right front wrap', 'Back bodice', 'Skirt front (2)', 'Skirt back', 'Sleeve (2)', 'Tie belt', 'Inner tie', 'Neckline facing']
  }
]

export default function DesignAnalyzer() {
  const [selectedDesign, setSelectedDesign] = useState(null)
  const [activeStep, setActiveStep] = useState(0)
  const [userNotes, setUserNotes] = useState({})
  const [practiceMode, setPracticeMode] = useState(false)

  const updateNote = (stepKey, value) => {
    setUserNotes(prev => ({ ...prev, [stepKey]: value }))
  }

  return (
    <div className="design-analyzer">
      <div className="analyzer-header">
        <h3>🔍 Design Analyzer — DECODE Framework</h3>
        <p>Learn to break down any design into its components. Select a design to analyze, or practice with your own observations.</p>

        <div className="mode-toggle">
          <button
            className={`mode-btn ${!practiceMode ? 'active' : ''}`}
            onClick={() => setPracticeMode(false)}
          >
            📖 Guided Analysis
          </button>
          <button
            className={`mode-btn ${practiceMode ? 'active' : ''}`}
            onClick={() => setPracticeMode(true)}
          >
            ✏️ Practice Mode
          </button>
        </div>
      </div>

      {!practiceMode ? (
        <div className="analyzer-guided">
          <div className="design-selector">
            <h4>Select a Design to Analyze</h4>
            <div className="design-cards">
              {SAMPLE_DESIGNS.map(design => (
                <div
                  key={design.id}
                  className={`design-card ${selectedDesign?.id === design.id ? 'active' : ''}`}
                  onClick={() => setSelectedDesign(design)}
                >
                  <div className="design-icon">
                    {design.id === 'evening-gown' && '👗'}
                    {design.id === 'tailored-blazer' && '🤵'}
                    {design.id === 'wrap-dress' && '👘'}
                  </div>
                  <h5>{design.name}</h5>
                  <p>{design.description}</p>
                </div>
              ))}
            </div>
          </div>

          {selectedDesign && (
            <div className="analysis-content animate-fadeInUp">
              <div className="decode-steps">
                {DECODE_STEPS.map((step, idx) => (
                  <div
                    key={step.key}
                    className={`decode-step ${activeStep === idx ? 'active' : ''}`}
                    onClick={() => setActiveStep(idx)}
                  >
                    <div className="decode-letter" style={{ background: step.color }}>
                      {step.key.replace('2', '')}
                    </div>
                    <div className="decode-info">
                      <h5>{step.title}</h5>
                      <p className="decode-desc">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="analysis-detail">
                <div className="current-analysis">
                  <h4 style={{ color: DECODE_STEPS[activeStep].color }}>
                    {DECODE_STEPS[activeStep].icon} {DECODE_STEPS[activeStep].title} Analysis
                  </h4>
                  <p className="analysis-text">
                    {selectedDesign.analysis[DECODE_STEPS[activeStep].key]}
                  </p>
                </div>

                <div className="pattern-pieces-section">
                  <h4>✂️ Estimated Pattern Pieces</h4>
                  <div className="pieces-list">
                    {selectedDesign.patternPieces.map((piece, idx) => (
                      <div key={idx} className="piece-chip">
                        <span className="piece-number">{idx + 1}</span>
                        {piece}
                      </div>
                    ))}
                  </div>
                  <p className="pieces-count">
                    Total: approximately {selectedDesign.patternPieces.length} pattern pieces
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="analyzer-practice">
          <div className="practice-prompt">
            <h4>✏️ Practice: Analyze a Design</h4>
            <p>Look at any garment — one you're wearing, one in a photo, or one in a store. Use the DECODE framework to analyze it. Write your observations below:</p>
          </div>

          <div className="practice-grid">
            {DECODE_STEPS.map(step => (
              <div key={step.key} className="practice-field">
                <label style={{ color: step.color }}>
                  <span className="practice-letter" style={{ background: step.color }}>
                    {step.key.replace('2', '')}
                  </span>
                  {step.title}
                </label>
                <p className="field-hint">{step.description}</p>
                <textarea
                  placeholder={`Your ${step.title.toLowerCase()} observations...`}
                  value={userNotes[step.key] || ''}
                  onChange={(e) => updateNote(step.key, e.target.value)}
                  rows={3}
                />
              </div>
            ))}
          </div>

          <div className="practice-actions">
            <button
              className="btn btn-primary"
              onClick={() => {
                const filled = Object.values(userNotes).filter(v => v.trim()).length
                if (filled >= 4) {
                  alert('🎉 Great analysis! You\'re developing your designer eye. Keep practicing with different garments!')
                } else {
                  alert(`You've filled ${filled}/6 fields. Try to analyze all aspects for the most complete understanding.`)
                }
              }}
            >
              Check My Analysis
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setUserNotes({})}
            >
              Clear & Start Fresh
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

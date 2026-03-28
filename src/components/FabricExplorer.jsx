import { useState } from 'react'
import { fabricSwatches } from '../data/patterns'
import './FabricExplorer.css'

export default function FabricExplorer() {
  const [selectedFabric, setSelectedFabric] = useState(null)
  const [filter, setFilter] = useState('all')
  const [compareMode, setCompareMode] = useState(false)
  const [compareList, setCompareList] = useState([])

  const categories = ['all', ...new Set(fabricSwatches.map(f => f.category))]

  const filtered = filter === 'all'
    ? fabricSwatches
    : fabricSwatches.filter(f => f.category === filter)

  const toggleCompare = (fabric) => {
    setCompareList(prev =>
      prev.includes(fabric.id)
        ? prev.filter(id => id !== fabric.id)
        : prev.length < 3 ? [...prev, fabric.id] : prev
    )
  }

  const getTexturePattern = (fabric) => {
    switch (fabric.pattern) {
      case 'twill':
        return (
          <svg width="100%" height="100%" className="fabric-texture">
            <defs>
              <pattern id={`twill-${fabric.id}`} width="8" height="8" patternUnits="userSpaceOnUse">
                <line x1="0" y1="8" x2="8" y2="0" stroke="rgba(255,255,255,0.15)" strokeWidth="2"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={fabric.color}/>
            <rect width="100%" height="100%" fill={`url(#twill-${fabric.id})`}/>
          </svg>
        )
      case 'satin':
        return (
          <svg width="100%" height="100%" className="fabric-texture">
            <defs>
              <linearGradient id={`satin-${fabric.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: fabric.color, stopOpacity: 0.8 }}/>
                <stop offset="30%" style={{ stopColor: '#fff', stopOpacity: 0.3 }}/>
                <stop offset="50%" style={{ stopColor: fabric.color, stopOpacity: 1 }}/>
                <stop offset="70%" style={{ stopColor: '#fff', stopOpacity: 0.2 }}/>
                <stop offset="100%" style={{ stopColor: fabric.color, stopOpacity: 0.9 }}/>
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#satin-${fabric.id})`}/>
          </svg>
        )
      case 'knit':
        return (
          <svg width="100%" height="100%" className="fabric-texture">
            <defs>
              <pattern id={`knit-${fabric.id}`} width="10" height="12" patternUnits="userSpaceOnUse">
                <path d="M5,0 Q7,3 5,6 Q3,9 5,12" stroke="rgba(0,0,0,0.08)" fill="none" strokeWidth="1"/>
                <path d="M0,6 Q2,3 0,0" stroke="rgba(0,0,0,0.05)" fill="none" strokeWidth="1"/>
                <path d="M10,6 Q8,9 10,12" stroke="rgba(0,0,0,0.05)" fill="none" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={fabric.color}/>
            <rect width="100%" height="100%" fill={`url(#knit-${fabric.id})`}/>
          </svg>
        )
      case 'crepe':
        return (
          <svg width="100%" height="100%" className="fabric-texture">
            <defs>
              <filter id={`crepe-${fabric.id}`}>
                <feTurbulence type="turbulence" baseFrequency="0.8" numOctaves="4" result="turbulence"/>
                <feDisplacementMap in2="turbulence" in="SourceGraphic" scale="2"/>
              </filter>
            </defs>
            <rect width="100%" height="100%" fill={fabric.color}/>
            <rect width="100%" height="100%" fill="rgba(255,255,255,0.05)" filter={`url(#crepe-${fabric.id})`}/>
          </svg>
        )
      case 'pile':
        return (
          <svg width="100%" height="100%" className="fabric-texture">
            <defs>
              <linearGradient id={`pile-${fabric.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#fff', stopOpacity: 0.15 }}/>
                <stop offset="50%" style={{ stopColor: fabric.color }}/>
                <stop offset="100%" style={{ stopColor: '#000', stopOpacity: 0.2 }}/>
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={fabric.color}/>
            <rect width="100%" height="100%" fill={`url(#pile-${fabric.id})`}/>
          </svg>
        )
      default:
        return (
          <svg width="100%" height="100%" className="fabric-texture">
            <rect width="100%" height="100%" fill={fabric.color}/>
          </svg>
        )
    }
  }

  const renderPropertyBar = (label, value, levels) => {
    const levelMap = {
      'None': 0, 'Slight': 1, 'Slight bias stretch': 1,
      'Moderate': 2, 'Good': 3, 'Good (horizontal)': 3,
      'Very Light': 1, 'Light': 2, 'Light-Medium': 3,
      'Medium': 4, 'Medium-Heavy': 5, 'Heavy': 6,
      'Stiff': 1, 'Crisp': 2, 'Moderate': 3, 'Fluid': 4, 'Very Fluid': 5,
      'Transparent': 1, 'Semi-opaque': 2, 'Opaque': 3,
    }
    const level = levelMap[value] || 2
    const maxLevel = levels || 5

    return (
      <div className="property-bar">
        <span className="property-label">{label}</span>
        <div className="property-track">
          {[...Array(maxLevel)].map((_, i) => (
            <div
              key={i}
              className={`property-dot ${i < level ? 'filled' : ''}`}
            />
          ))}
        </div>
        <span className="property-value">{value}</span>
      </div>
    )
  }

  return (
    <div className="fabric-explorer">
      <div className="fabric-header">
        <h3>🧵 Fabric Explorer</h3>
        <p>Click on any fabric to explore its properties, uses, and design tips</p>

        <div className="fabric-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'all' ? 'All Fabrics' : cat}
            </button>
          ))}
        </div>

        <label className="compare-toggle">
          <input
            type="checkbox"
            checked={compareMode}
            onChange={(e) => {
              setCompareMode(e.target.checked)
              if (!e.target.checked) setCompareList([])
            }}
          />
          <span>Compare Mode (select up to 3)</span>
        </label>
      </div>

      <div className="fabric-grid">
        {filtered.map(fabric => (
          <div
            key={fabric.id}
            className={`fabric-card ${selectedFabric?.id === fabric.id ? 'selected' : ''} ${compareList.includes(fabric.id) ? 'comparing' : ''}`}
            onClick={() => compareMode ? toggleCompare(fabric) : setSelectedFabric(fabric)}
          >
            <div className="fabric-swatch">
              {getTexturePattern(fabric)}
              {compareMode && compareList.includes(fabric.id) && (
                <div className="compare-badge">✓</div>
              )}
            </div>
            <div className="fabric-info">
              <h4>{fabric.name}</h4>
              <span className="fabric-category">{fabric.category}</span>
              <div className="fabric-quick-props">
                <span title="Weight">{fabric.weight}</span>
                <span title="Drape">{fabric.drape}</span>
              </div>
            </div>
            <div className="fabric-price">{fabric.priceRange}</div>
          </div>
        ))}
      </div>

      {/* Detail Panel */}
      {selectedFabric && !compareMode && (
        <div className="fabric-detail animate-fadeInUp">
          <div className="detail-header">
            <div className="detail-swatch-large">
              {getTexturePattern(selectedFabric)}
            </div>
            <div>
              <h3>{selectedFabric.name}</h3>
              <span className="badge">{selectedFabric.category}</span>
            </div>
            <button className="close-btn" onClick={() => setSelectedFabric(null)}>✕</button>
          </div>

          <div className="detail-properties">
            {renderPropertyBar('Weight', selectedFabric.weight, 6)}
            {renderPropertyBar('Drape', selectedFabric.drape, 5)}
            {renderPropertyBar('Stretch', selectedFabric.stretch, 4)}
            {renderPropertyBar('Opacity', selectedFabric.opacity, 3)}
          </div>

          <div className="detail-section">
            <h4>📝 Texture</h4>
            <p>{selectedFabric.texture}</p>
          </div>

          <div className="detail-section">
            <h4>👗 Common Uses</h4>
            <div className="use-tags">
              {selectedFabric.uses.map(use => (
                <span key={use} className="use-tag">{use}</span>
              ))}
            </div>
          </div>

          <div className="detail-section">
            <h4>💡 Design Tips</h4>
            <p className="design-tip">{selectedFabric.designTips}</p>
          </div>

          <div className="detail-section">
            <h4>🧼 Care</h4>
            <p>{selectedFabric.careInstructions}</p>
          </div>
        </div>
      )}

      {/* Compare Panel */}
      {compareMode && compareList.length >= 2 && (
        <div className="compare-panel animate-fadeInUp">
          <h3>📊 Fabric Comparison</h3>
          <div className="compare-grid" style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}>
            <div className="compare-header">Property</div>
            {compareList.map(id => {
              const f = fabricSwatches.find(fb => fb.id === id)
              return <div key={id} className="compare-header">{f.name}</div>
            })}

            {['weight', 'drape', 'stretch', 'texture', 'opacity'].map(prop => (
              <>
                <div key={prop} className="compare-prop">{prop.charAt(0).toUpperCase() + prop.slice(1)}</div>
                {compareList.map(id => {
                  const f = fabricSwatches.find(fb => fb.id === id)
                  return <div key={`${id}-${prop}`} className="compare-value">{f[prop]}</div>
                })}
              </>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

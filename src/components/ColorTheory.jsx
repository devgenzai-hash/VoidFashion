import { useState, useRef, useEffect } from 'react'
import './ColorTheory.css'

const HARMONIES = ['complementary', 'analogous', 'triadic', 'split-complementary', 'monochromatic']

function hslToHex(h, s, l) {
  l /= 100
  const a = s * Math.min(l, 1 - l) / 100
  const f = n => {
    const k = (n + h / 30) % 12
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

function hexToHsl(hex) {
  let r = parseInt(hex.slice(1, 3), 16) / 255
  let g = parseInt(hex.slice(3, 5), 16) / 255
  let b = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h, s, l = (max + min) / 2
  if (max === min) {
    h = s = 0
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)]
}

export default function ColorTheory() {
  const [hue, setHue] = useState(0)
  const [saturation, setSaturation] = useState(75)
  const [lightness, setLightness] = useState(50)
  const [harmony, setHarmony] = useState('complementary')
  const [palette, setPalette] = useState([])
  const [savedPalettes, setSavedPalettes] = useState([])
  const wheelRef = useRef(null)

  const baseColor = hslToHex(hue, saturation, lightness)

  useEffect(() => {
    generateHarmony()
  }, [hue, saturation, lightness, harmony])

  const generateHarmony = () => {
    let colors = []
    switch (harmony) {
      case 'complementary':
        colors = [
          { h: hue, s: saturation, l: lightness },
          { h: (hue + 180) % 360, s: saturation, l: lightness },
        ]
        break
      case 'analogous':
        colors = [
          { h: (hue - 30 + 360) % 360, s: saturation, l: lightness },
          { h: hue, s: saturation, l: lightness },
          { h: (hue + 30) % 360, s: saturation, l: lightness },
        ]
        break
      case 'triadic':
        colors = [
          { h: hue, s: saturation, l: lightness },
          { h: (hue + 120) % 360, s: saturation, l: lightness },
          { h: (hue + 240) % 360, s: saturation, l: lightness },
        ]
        break
      case 'split-complementary':
        colors = [
          { h: hue, s: saturation, l: lightness },
          { h: (hue + 150) % 360, s: saturation, l: lightness },
          { h: (hue + 210) % 360, s: saturation, l: lightness },
        ]
        break
      case 'monochromatic':
        colors = [
          { h: hue, s: saturation, l: 25 },
          { h: hue, s: saturation, l: 40 },
          { h: hue, s: saturation, l: lightness },
          { h: hue, s: saturation, l: 70 },
          { h: hue, s: saturation, l: 85 },
        ]
        break
    }
    setPalette(colors.map(c => ({
      hex: hslToHex(c.h, c.s, c.l),
      hsl: `hsl(${c.h}, ${c.s}%, ${c.l}%)`
    })))
  }

  const handleWheelClick = (e) => {
    const rect = wheelRef.current.getBoundingClientRect()
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const x = e.clientX - rect.left - centerX
    const y = e.clientY - rect.top - centerY
    const angle = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360
    const dist = Math.sqrt(x * x + y * y) / (rect.width / 2)
    setHue(Math.round(angle))
    setSaturation(Math.min(100, Math.round(dist * 100)))
  }

  const savePalette = () => {
    setSavedPalettes(prev => [...prev, { colors: [...palette], harmony, timestamp: Date.now() }])
  }

  const colorPsychology = {
    red: { range: [345, 15], mood: 'Power, Passion, Confidence', fashion: 'Statement pieces, evening wear, power dressing' },
    orange: { range: [15, 45], mood: 'Energy, Warmth, Creativity', fashion: 'Resort wear, autumn collections, accessories' },
    yellow: { range: [45, 70], mood: 'Optimism, Joy, Warmth', fashion: 'Summer collections, accent pieces, casual wear' },
    green: { range: [70, 165], mood: 'Nature, Growth, Balance', fashion: 'Sustainable fashion, military-inspired, spring collections' },
    blue: { range: [165, 260], mood: 'Trust, Calm, Authority', fashion: 'Corporate wear, denim, nautical themes' },
    purple: { range: [260, 310], mood: 'Luxury, Creativity, Royalty', fashion: 'Evening wear, haute couture, accessories' },
    pink: { range: [310, 345], mood: 'Romance, Femininity, Playfulness', fashion: 'Spring/summer collections, bridal, casual wear' },
  }

  const getCurrentMood = () => {
    for (const [, data] of Object.entries(colorPsychology)) {
      if (data.range[0] <= data.range[1]) {
        if (hue >= data.range[0] && hue < data.range[1]) return data
      } else {
        if (hue >= data.range[0] || hue < data.range[1]) return data
      }
    }
    return colorPsychology.red
  }

  const mood = getCurrentMood()

  return (
    <div className="color-theory">
      <div className="color-workspace">
        <div className="color-wheel-section">
          <h4>🎨 Color Wheel</h4>
          <div
            ref={wheelRef}
            className="color-wheel"
            onClick={handleWheelClick}
          >
            <div className="wheel-inner">
              {[...Array(360)].map((_, i) => (
                <div
                  key={i}
                  className="wheel-segment"
                  style={{
                    background: `hsl(${i}, ${saturation}%, ${lightness}%)`,
                    transform: `rotate(${i}deg)`,
                  }}
                />
              ))}
              <div
                className="wheel-indicator"
                style={{
                  transform: `rotate(${hue}deg) translateX(${saturation * 0.8}px)`,
                }}
              />
              <div className="wheel-center" style={{ background: baseColor }} />
            </div>
          </div>

          <div className="color-sliders">
            <div className="slider-group">
              <label>Hue: {hue}°</label>
              <input
                type="range"
                min="0"
                max="360"
                value={hue}
                onChange={(e) => setHue(parseInt(e.target.value))}
                className="hue-slider"
                style={{
                  background: `linear-gradient(to right, 
                    hsl(0, ${saturation}%, ${lightness}%),
                    hsl(60, ${saturation}%, ${lightness}%),
                    hsl(120, ${saturation}%, ${lightness}%),
                    hsl(180, ${saturation}%, ${lightness}%),
                    hsl(240, ${saturation}%, ${lightness}%),
                    hsl(300, ${saturation}%, ${lightness}%),
                    hsl(360, ${saturation}%, ${lightness}%))`
                }}
              />
            </div>
            <div className="slider-group">
              <label>Saturation: {saturation}%</label>
              <input
                type="range"
                min="0"
                max="100"
                value={saturation}
                onChange={(e) => setSaturation(parseInt(e.target.value))}
                style={{
                  background: `linear-gradient(to right, hsl(${hue}, 0%, ${lightness}%), hsl(${hue}, 100%, ${lightness}%))`
                }}
              />
            </div>
            <div className="slider-group">
              <label>Lightness: {lightness}%</label>
              <input
                type="range"
                min="5"
                max="95"
                value={lightness}
                onChange={(e) => setLightness(parseInt(e.target.value))}
                style={{
                  background: `linear-gradient(to right, hsl(${hue}, ${saturation}%, 5%), hsl(${hue}, ${saturation}%, 50%), hsl(${hue}, ${saturation}%, 95%))`
                }}
              />
            </div>
          </div>
        </div>

        <div className="color-results">
          <div className="harmony-selector">
            <h4>Color Harmony</h4>
            <div className="harmony-buttons">
              {HARMONIES.map(h => (
                <button
                  key={h}
                  className={`harmony-btn ${harmony === h ? 'active' : ''}`}
                  onClick={() => setHarmony(h)}
                >
                  {h.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="palette-display">
            <h4>Generated Palette</h4>
            <div className="palette-colors">
              {palette.map((color, idx) => (
                <div key={idx} className="palette-color">
                  <div
                    className="palette-swatch"
                    style={{ background: color.hex }}
                  />
                  <span className="palette-hex">{color.hex}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-sm btn-primary" onClick={savePalette}>
              💾 Save Palette
            </button>
          </div>

          <div className="color-preview">
            <h4>Preview on Garment</h4>
            <div className="garment-preview">
              <svg viewBox="0 0 200 300" className="garment-svg">
                {/* Simplified dress shape */}
                <path
                  d="M80,40 Q85,30 100,28 Q115,30 120,40 L130,80 L145,280 Q145,290 100,290 Q55,290 55,280 L70,80 Z"
                  fill={palette[0]?.hex || baseColor}
                  stroke="rgba(0,0,0,0.1)"
                  strokeWidth="1"
                />
                {/* Collar/neckline */}
                <path
                  d="M85,40 Q100,50 115,40"
                  fill="none"
                  stroke={palette[1]?.hex || '#333'}
                  strokeWidth="2"
                />
                {/* Belt/waist detail */}
                <rect
                  x="72"
                  y="120"
                  width="56"
                  height="8"
                  rx="2"
                  fill={palette[1]?.hex || '#333'}
                />
                {/* Skirt folds */}
                <path
                  d="M80,130 L65,280"
                  fill="none"
                  stroke="rgba(0,0,0,0.05)"
                  strokeWidth="1"
                />
                <path
                  d="M100,130 L100,285"
                  fill="none"
                  stroke="rgba(0,0,0,0.05)"
                  strokeWidth="1"
                />
                <path
                  d="M120,130 L135,280"
                  fill="none"
                  stroke="rgba(0,0,0,0.05)"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>

          <div className="color-psychology">
            <h4>🧠 Color Psychology</h4>
            <div className="psychology-card">
              <p><strong>Mood:</strong> {mood.mood}</p>
              <p><strong>Fashion Use:</strong> {mood.fashion}</p>
            </div>
          </div>
        </div>
      </div>

      {savedPalettes.length > 0 && (
        <div className="saved-palettes">
          <h4>💾 Saved Palettes</h4>
          <div className="saved-grid">
            {savedPalettes.map((sp, idx) => (
              <div key={idx} className="saved-palette-card">
                <div className="saved-colors">
                  {sp.colors.map((c, ci) => (
                    <div key={ci} className="saved-swatch" style={{ background: c.hex }} />
                  ))}
                </div>
                <span className="saved-harmony">{sp.harmony}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

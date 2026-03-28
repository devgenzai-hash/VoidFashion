import { useState, useRef, useEffect, useCallback } from 'react'
import './DrawingCanvas.css'

const TOOLS = [
  { id: 'pencil', icon: '✏️', name: 'Pencil', cursor: 'crosshair' },
  { id: 'pen', icon: '🖊️', name: 'Pen', cursor: 'crosshair' },
  { id: 'brush', icon: '🖌️', name: 'Brush', cursor: 'crosshair' },
  { id: 'eraser', icon: '🧹', name: 'Eraser', cursor: 'cell' },
  { id: 'line', icon: '📏', name: 'Straight Line', cursor: 'crosshair' },
  { id: 'rect', icon: '⬜', name: 'Rectangle', cursor: 'crosshair' },
  { id: 'ellipse', icon: '⭕', name: 'Ellipse', cursor: 'crosshair' },
]

const COLORS = [
  '#1a1a2e', '#2d2d2d', '#555555', '#888888', '#c4c4c4',
  '#e94560', '#ff6b6b', '#f39c12', '#e67e22', '#d4a574',
  '#2ecc71', '#27ae60', '#3498db', '#2980b9', '#9b59b6',
  '#e74c3c', '#1abc9c', '#f1c40f', '#e8d5b7', '#ffffff',
]

const BRUSH_SIZES = [1, 2, 4, 6, 8, 12, 16, 24]

const GUIDE_TEMPLATES = [
  { id: 'none', name: 'No Guide', icon: '🚫' },
  { id: 'figure', name: '9-Head Figure', icon: '🧍' },
  { id: 'grid', name: 'Grid', icon: '🔲' },
  { id: 'dress-form', name: 'Dress Form', icon: '👗' },
]

export default function DrawingCanvas({ mode = 'free', width = 800, height = 600 }) {
  const canvasRef = useRef(null)
  const guideCanvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [tool, setTool] = useState('pencil')
  const [color, setColor] = useState('#1a1a2e')
  const [brushSize, setBrushSize] = useState(2)
  const [guide, setGuide] = useState('none')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [opacity, setOpacity] = useState(1)
  const startPos = useRef(null)
  const lastPos = useRef(null)

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    saveState()
  }, [])

  // Draw guide overlay
  useEffect(() => {
    const guideCanvas = guideCanvasRef.current
    if (!guideCanvas) return
    const ctx = guideCanvas.getContext('2d')
    ctx.clearRect(0, 0, width, height)

    if (guide === 'grid') {
      drawGrid(ctx)
    } else if (guide === 'figure') {
      drawFigureGuide(ctx)
    } else if (guide === 'dress-form') {
      drawDressForm(ctx)
    }
  }, [guide, width, height])

  const drawGrid = (ctx) => {
    ctx.strokeStyle = 'rgba(200, 200, 255, 0.3)'
    ctx.lineWidth = 0.5
    const step = 30
    for (let x = 0; x <= width; x += step) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
    for (let y = 0; y <= height; y += step) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }
  }

  const drawFigureGuide = (ctx) => {
    const centerX = width / 2
    const headSize = height / 10.5
    const startY = 20

    ctx.strokeStyle = 'rgba(233, 69, 96, 0.2)'
    ctx.lineWidth = 1
    ctx.setLineDash([5, 5])

    // Draw 9 head divisions
    for (let i = 0; i <= 9; i++) {
      const y = startY + i * headSize
      ctx.beginPath()
      ctx.moveTo(centerX - 100, y)
      ctx.lineTo(centerX + 100, y)
      ctx.stroke()

      ctx.fillStyle = 'rgba(233, 69, 96, 0.3)'
      ctx.font = '10px Inter'
      ctx.fillText(`Head ${i + 1}`, centerX + 105, y + 4)
    }

    // Center line
    ctx.beginPath()
    ctx.moveTo(centerX, startY)
    ctx.lineTo(centerX, startY + 9 * headSize)
    ctx.stroke()

    // Body outline
    ctx.setLineDash([])
    ctx.strokeStyle = 'rgba(233, 69, 96, 0.15)'
    ctx.lineWidth = 2

    // Head oval
    ctx.beginPath()
    ctx.ellipse(centerX, startY + headSize * 0.5, headSize * 0.35, headSize * 0.5, 0, 0, Math.PI * 2)
    ctx.stroke()

    // Shoulders
    const shoulderY = startY + headSize * 1.5
    ctx.beginPath()
    ctx.moveTo(centerX - 60, shoulderY)
    ctx.lineTo(centerX + 60, shoulderY)
    ctx.stroke()

    // Waist
    const waistY = startY + headSize * 3
    ctx.beginPath()
    ctx.moveTo(centerX - 30, waistY)
    ctx.lineTo(centerX + 30, waistY)
    ctx.stroke()

    // Hips
    const hipY = startY + headSize * 4
    ctx.beginPath()
    ctx.moveTo(centerX - 45, hipY)
    ctx.lineTo(centerX + 45, hipY)
    ctx.stroke()

    // Body curves (simplified)
    ctx.beginPath()
    ctx.moveTo(centerX - 60, shoulderY)
    ctx.quadraticCurveTo(centerX - 40, waistY, centerX - 30, waistY)
    ctx.quadraticCurveTo(centerX - 50, hipY - 10, centerX - 45, hipY)
    ctx.lineTo(centerX - 25, startY + headSize * 7.5)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(centerX + 60, shoulderY)
    ctx.quadraticCurveTo(centerX + 40, waistY, centerX + 30, waistY)
    ctx.quadraticCurveTo(centerX + 50, hipY - 10, centerX + 45, hipY)
    ctx.lineTo(centerX + 25, startY + headSize * 7.5)
    ctx.stroke()

    // Labels
    ctx.fillStyle = 'rgba(233, 69, 96, 0.3)'
    ctx.font = '9px Inter'
    const labels = ['Head', 'Chest', 'Bust', 'Waist', 'Hip', 'Mid-thigh', 'Knee', 'Mid-calf', 'Ankle', 'Floor']
    labels.forEach((label, i) => {
      ctx.fillText(label, 10, startY + i * headSize + headSize * 0.5)
    })
  }

  const drawDressForm = (ctx) => {
    const cx = width / 2
    const startY = 40
    ctx.strokeStyle = 'rgba(212, 165, 116, 0.25)'
    ctx.lineWidth = 2

    // Neck
    ctx.beginPath()
    ctx.moveTo(cx - 15, startY)
    ctx.lineTo(cx - 12, startY + 30)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(cx + 15, startY)
    ctx.lineTo(cx + 12, startY + 30)
    ctx.stroke()

    // Shoulders & Torso
    ctx.beginPath()
    ctx.moveTo(cx - 12, startY + 30)
    ctx.quadraticCurveTo(cx - 80, startY + 35, cx - 85, startY + 80)
    ctx.quadraticCurveTo(cx - 90, startY + 150, cx - 50, startY + 180)
    ctx.quadraticCurveTo(cx - 35, startY + 200, cx - 42, startY + 230)
    ctx.quadraticCurveTo(cx - 60, startY + 290, cx - 65, startY + 350)
    ctx.lineTo(cx - 65, startY + 400)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(cx + 12, startY + 30)
    ctx.quadraticCurveTo(cx + 80, startY + 35, cx + 85, startY + 80)
    ctx.quadraticCurveTo(cx + 90, startY + 150, cx + 50, startY + 180)
    ctx.quadraticCurveTo(cx + 35, startY + 200, cx + 42, startY + 230)
    ctx.quadraticCurveTo(cx + 60, startY + 290, cx + 65, startY + 350)
    ctx.lineTo(cx + 65, startY + 400)
    ctx.stroke()

    // Stand
    ctx.beginPath()
    ctx.moveTo(cx, startY + 400)
    ctx.lineTo(cx, startY + 480)
    ctx.stroke()

    // Base
    ctx.beginPath()
    ctx.ellipse(cx, startY + 485, 40, 10, 0, 0, Math.PI * 2)
    ctx.stroke()

    // Bust line
    ctx.setLineDash([3, 3])
    ctx.strokeStyle = 'rgba(212, 165, 116, 0.15)'
    ctx.beginPath()
    ctx.moveTo(cx - 90, startY + 120)
    ctx.lineTo(cx + 90, startY + 120)
    ctx.stroke()
    ctx.fillStyle = 'rgba(212, 165, 116, 0.25)'
    ctx.font = '9px Inter'
    ctx.fillText('Bust Line', cx + 95, startY + 123)

    // Waist line
    ctx.beginPath()
    ctx.moveTo(cx - 55, startY + 180)
    ctx.lineTo(cx + 55, startY + 180)
    ctx.stroke()
    ctx.fillText('Waist Line', cx + 60, startY + 183)

    // Hip line
    ctx.beginPath()
    ctx.moveTo(cx - 70, startY + 250)
    ctx.lineTo(cx + 70, startY + 250)
    ctx.stroke()
    ctx.fillText('Hip Line', cx + 75, startY + 253)
    ctx.setLineDash([])
  }

  const saveState = useCallback(() => {
    const canvas = canvasRef.current
    const data = canvas.toDataURL()
    setHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1)
      newHistory.push(data)
      return newHistory.slice(-50) // Keep last 50 states
    })
    setHistoryIndex(prev => Math.min(prev + 1, 49))
  }, [historyIndex])

  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1
      setHistoryIndex(newIndex)
      const img = new Image()
      img.onload = () => {
        const ctx = canvasRef.current.getContext('2d')
        ctx.clearRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0)
      }
      img.src = history[newIndex]
    }
  }

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1
      setHistoryIndex(newIndex)
      const img = new Image()
      img.onload = () => {
        const ctx = canvasRef.current.getContext('2d')
        ctx.clearRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0)
      }
      img.src = history[newIndex]
    }
  }

  const clearCanvas = () => {
    const ctx = canvasRef.current.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
    saveState()
  }

  const download = () => {
    const link = document.createElement('a')
    link.download = 'fashion-sketch.png'
    link.href = canvasRef.current.toDataURL()
    link.click()
  }

  const getPos = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    if (e.touches) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY
      }
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    }
  }

  const startDrawing = (e) => {
    e.preventDefault()
    const pos = getPos(e)
    startPos.current = pos
    lastPos.current = pos
    setIsDrawing(true)

    if (['pencil', 'pen', 'brush', 'eraser'].includes(tool)) {
      const ctx = canvasRef.current.getContext('2d')
      ctx.beginPath()
      ctx.moveTo(pos.x, pos.y)
    }
  }

  const draw = (e) => {
    if (!isDrawing) return
    e.preventDefault()
    const pos = getPos(e)
    const ctx = canvasRef.current.getContext('2d')

    ctx.globalAlpha = tool === 'eraser' ? 1 : opacity

    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineWidth = brushSize * 3
      ctx.lineTo(pos.x, pos.y)
      ctx.stroke()
      ctx.globalCompositeOperation = 'source-over'
    } else if (tool === 'pencil') {
      ctx.strokeStyle = color
      ctx.lineWidth = brushSize * 0.5
      ctx.lineTo(pos.x, pos.y)
      ctx.stroke()
    } else if (tool === 'pen') {
      ctx.strokeStyle = color
      ctx.lineWidth = brushSize
      ctx.lineTo(pos.x, pos.y)
      ctx.stroke()
    } else if (tool === 'brush') {
      ctx.strokeStyle = color
      ctx.lineWidth = brushSize * 2
      ctx.lineTo(pos.x, pos.y)
      ctx.stroke()
    } else if (['line', 'rect', 'ellipse'].includes(tool)) {
      // For shape tools, redraw from last state
      if (history[historyIndex]) {
        const img = new Image()
        img.onload = () => {
          ctx.clearRect(0, 0, width, height)
          ctx.drawImage(img, 0, 0)
          ctx.strokeStyle = color
          ctx.lineWidth = brushSize
          ctx.globalAlpha = opacity

          if (tool === 'line') {
            ctx.beginPath()
            ctx.moveTo(startPos.current.x, startPos.current.y)
            ctx.lineTo(pos.x, pos.y)
            ctx.stroke()
          } else if (tool === 'rect') {
            ctx.beginPath()
            ctx.strokeRect(
              startPos.current.x, startPos.current.y,
              pos.x - startPos.current.x, pos.y - startPos.current.y
            )
          } else if (tool === 'ellipse') {
            const rx = Math.abs(pos.x - startPos.current.x) / 2
            const ry = Math.abs(pos.y - startPos.current.y) / 2
            const cx = (startPos.current.x + pos.x) / 2
            const cy = (startPos.current.y + pos.y) / 2
            ctx.beginPath()
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
            ctx.stroke()
          }
        }
        img.src = history[historyIndex]
      }
    }

    ctx.globalAlpha = 1
    lastPos.current = pos
  }

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false)
      saveState()
    }
  }

  return (
    <div className="drawing-canvas-container">
      <div className="canvas-toolbar">
        <div className="toolbar-section">
          <span className="toolbar-label">Tools</span>
          <div className="tool-group">
            {TOOLS.map(t => (
              <button
                key={t.id}
                className={`tool-btn ${tool === t.id ? 'active' : ''}`}
                onClick={() => setTool(t.id)}
                title={t.name}
              >
                {t.icon}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-section">
          <span className="toolbar-label">Color</span>
          <div className="color-palette">
            {COLORS.map(c => (
              <button
                key={c}
                className={`color-swatch ${color === c ? 'active' : ''}`}
                style={{ background: c }}
                onClick={() => setColor(c)}
              />
            ))}
          </div>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-section">
          <span className="toolbar-label">Size: {brushSize}px</span>
          <div className="size-selector">
            {BRUSH_SIZES.map(s => (
              <button
                key={s}
                className={`size-btn ${brushSize === s ? 'active' : ''}`}
                onClick={() => setBrushSize(s)}
              >
                <span className="size-dot" style={{ width: Math.min(s * 1.5, 20), height: Math.min(s * 1.5, 20) }} />
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-section">
          <span className="toolbar-label">Opacity: {Math.round(opacity * 100)}%</span>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={opacity}
            onChange={(e) => setOpacity(parseFloat(e.target.value))}
            className="opacity-slider"
          />
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-section">
          <span className="toolbar-label">Guide</span>
          <div className="tool-group">
            {GUIDE_TEMPLATES.map(g => (
              <button
                key={g.id}
                className={`tool-btn ${guide === g.id ? 'active' : ''}`}
                onClick={() => setGuide(g.id)}
                title={g.name}
              >
                {g.icon}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-section">
          <span className="toolbar-label">Actions</span>
          <div className="tool-group">
            <button className="tool-btn" onClick={undo} title="Undo">↩️</button>
            <button className="tool-btn" onClick={redo} title="Redo">↪️</button>
            <button className="tool-btn" onClick={clearCanvas} title="Clear">🗑️</button>
            <button className="tool-btn" onClick={download} title="Download">💾</button>
          </div>
        </div>
      </div>

      <div className="canvas-wrapper">
        <canvas
          ref={guideCanvasRef}
          width={width}
          height={height}
          className="guide-canvas"
        />
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          className="main-canvas"
          style={{ cursor: TOOLS.find(t => t.id === tool)?.cursor || 'crosshair' }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>

      {mode !== 'free' && (
        <div className="canvas-hint">
          {mode === 'line-practice' && '✏️ Practice drawing confident, straight lines from left to right. Try curves, diagonals, and flowing lines.'}
          {mode === 'gesture' && '⚡ Quick gesture sketching: Capture the pose in 30 seconds! Focus on the overall flow, not details.'}
          {mode === 'garment' && '👗 Draw garments on the figure guide. Notice how fabric follows the body and creates folds.'}
          {mode === 'illustration' && '🎨 Create a fashion illustration. Focus on fabric rendering, movement, and your personal style.'}
        </div>
      )}
    </div>
  )
}

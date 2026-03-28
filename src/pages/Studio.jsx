import { useState } from 'react'
import DrawingCanvas from '../components/DrawingCanvas'
import PatternMaker from '../components/PatternMaker'
import FabricExplorer from '../components/FabricExplorer'
import ColorTheory from '../components/ColorTheory'
import StitchSimulator from '../components/StitchSimulator'
import BodyProportions from '../components/BodyProportions'
import DesignAnalyzer from '../components/DesignAnalyzer'
import './Studio.css'

const STUDIO_TOOLS = [
  { id: 'canvas', name: 'Drawing Canvas', icon: '✏️', description: 'Sketch fashion figures and designs' },
  { id: 'patterns', name: 'Pattern Maker', icon: '📐', description: 'Create and modify pattern blocks' },
  { id: 'fabrics', name: 'Fabric Explorer', icon: '🧵', description: 'Explore fabric types and properties' },
  { id: 'colors', name: 'Color Theory', icon: '🎨', description: 'Build palettes and explore harmonies' },
  { id: 'stitches', name: 'Stitch Simulator', icon: '🪡', description: 'Learn stitch types step by step' },
  { id: 'body', name: 'Body Proportions', icon: '🧍', description: 'Interactive fashion figure study' },
  { id: 'analyzer', name: 'Design Analyzer', icon: '🔍', description: 'Break down any design with DECODE' },
]

export default function Studio() {
  const [activeTool, setActiveTool] = useState('canvas')

  return (
    <div className="studio-page">
      <div className="studio-sidebar">
        <div className="sidebar-header">
          <h3>🎨 Design Studio</h3>
          <p>Your interactive workshop</p>
        </div>
        <div className="sidebar-tools">
          {STUDIO_TOOLS.map(tool => (
            <button
              key={tool.id}
              className={`sidebar-tool ${activeTool === tool.id ? 'active' : ''}`}
              onClick={() => setActiveTool(tool.id)}
            >
              <span className="st-icon">{tool.icon}</span>
              <div className="st-info">
                <span className="st-name">{tool.name}</span>
                <span className="st-desc">{tool.description}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="studio-workspace">
        <div className="workspace-header">
          <h2>
            {STUDIO_TOOLS.find(t => t.id === activeTool)?.icon}{' '}
            {STUDIO_TOOLS.find(t => t.id === activeTool)?.name}
          </h2>
          <p>{STUDIO_TOOLS.find(t => t.id === activeTool)?.description}</p>
        </div>

        <div className="workspace-content">
          {activeTool === 'canvas' && <DrawingCanvas />}
          {activeTool === 'patterns' && <PatternMaker />}
          {activeTool === 'fabrics' && <FabricExplorer />}
          {activeTool === 'colors' && <ColorTheory />}
          {activeTool === 'stitches' && <StitchSimulator />}
          {activeTool === 'body' && <BodyProportions />}
          {activeTool === 'analyzer' && <DesignAnalyzer />}
        </div>
      </div>
    </div>
  )
}

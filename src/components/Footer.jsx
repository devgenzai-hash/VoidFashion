import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="brand-icon">✦</span>
              <span>
                <span className="brand-void">VOID</span>
                <span className="brand-fashion">FASHION</span>
              </span>
            </div>
            <p>From zero to Hollywood-level fashion designer. The most comprehensive interactive fashion design education platform.</p>
          </div>

          <div className="footer-section">
            <h4>Learning</h4>
            <Link to="/curriculum">Full Curriculum</Link>
            <Link to="/studio">Design Studio</Link>
            <Link to="/module/intro-fashion">Start Learning</Link>
          </div>

          <div className="footer-section">
            <h4>Interactive Tools</h4>
            <Link to="/studio">Drawing Canvas</Link>
            <Link to="/studio">Pattern Maker</Link>
            <Link to="/studio">Fabric Explorer</Link>
            <Link to="/studio">Color Theory</Link>
          </div>

          <div className="footer-section">
            <h4>Levels</h4>
            <Link to="/curriculum">🌱 Foundation</Link>
            <Link to="/curriculum">🔧 Core Skills</Link>
            <Link to="/curriculum">✂️ Pattern Mastery</Link>
            <Link to="/curriculum">🧠 Design Thinking</Link>
            <Link to="/curriculum">👑 Master Class</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Void Fashion Academy. Designed to create the next generation of fashion designers.</p>
          <p className="footer-tagline">Every great designer started from zero. ✦</p>
        </div>
      </div>
    </footer>
  )
}

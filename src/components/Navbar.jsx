import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar({ progress }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">✦</span>
          <span className="brand-text">
            <span className="brand-void">VOID</span>
            <span className="brand-fashion">FASHION</span>
          </span>
        </Link>

        <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/curriculum" className={`nav-link ${location.pathname === '/curriculum' ? 'active' : ''}`}>
            Curriculum
          </Link>
          <Link to="/studio" className={`nav-link ${location.pathname === '/studio' ? 'active' : ''}`}>
            Studio
          </Link>
        </div>

        <div className="navbar-right">
          <div className="xp-badge" title={`${progress?.totalXP || 0} Experience Points`}>
            <span className="xp-icon">⚡</span>
            <span className="xp-count">{progress?.totalXP || 0} XP</span>
          </div>
          <div className="lessons-badge" title="Lessons completed">
            <span className="lessons-icon">📚</span>
            <span className="lessons-count">{progress?.completedLessons?.length || 0}</span>
          </div>
        </div>

        <button
          className={`mobile-toggle ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}

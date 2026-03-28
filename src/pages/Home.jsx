import { Link } from 'react-router-dom'
import { modules, levels, getTotalLessons } from '../data/curriculum'
import './Home.css'

export default function Home({ progress }) {
  const completedCount = progress?.completedLessons?.length || 0
  const totalLessons = getTotalLessons()
  const progressPercent = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-pattern" />
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <div className="hero-badge">✦ Interactive Fashion Design Academy</div>
            <h1>
              From <span className="text-gradient">Zero</span> to
              <br />
              <em>Hollywood-Level</em>
              <br />
              Fashion Designer
            </h1>
            <p className="hero-description">
              Master every aspect of fashion design — from your first pencil stroke to creating
              red-carpet worthy garments. Learn not just <strong>how to make</strong>, but
              <strong> how to think</strong> like a world-class designer.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">{modules.length}</span>
                <span className="stat-label">Modules</span>
              </div>
              <div className="stat">
                <span className="stat-number">{totalLessons}</span>
                <span className="stat-label">Lessons</span>
              </div>
              <div className="stat">
                <span className="stat-number">7</span>
                <span className="stat-label">Interactive Tools</span>
              </div>
              <div className="stat">
                <span className="stat-number">5</span>
                <span className="stat-label">Skill Levels</span>
              </div>
            </div>
            <div className="hero-actions">
              <Link to="/curriculum" className="btn btn-primary btn-lg">
                Start Learning →
              </Link>
              <Link to="/studio" className="btn btn-secondary btn-lg">
                Open Studio
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card hero-card-1">
              <span className="card-emoji">✏️</span>
              <span>Fashion Sketching</span>
            </div>
            <div className="hero-card hero-card-2">
              <span className="card-emoji">✂️</span>
              <span>Pattern Making</span>
            </div>
            <div className="hero-card hero-card-3">
              <span className="card-emoji">🧵</span>
              <span>Garment Construction</span>
            </div>
            <div className="hero-card hero-card-4">
              <span className="card-emoji">🎨</span>
              <span>Color & Fabric</span>
            </div>
            <div className="hero-card hero-card-5">
              <span className="card-emoji">🧠</span>
              <span>Design Thinking</span>
            </div>
            <div className="hero-mannequin">
              <svg viewBox="0 0 200 400" className="mannequin-svg">
                <path d="M90,20 Q100,5 110,20 L112,45 Q115,50 120,52 L135,55 Q155,60 158,90 Q160,130 140,150 Q130,155 125,170 Q120,185 128,200 Q140,230 145,300 Q147,340 145,380 L140,385 L110,385 L115,300 Q115,260 110,240 L100,200 L90,240 Q85,260 85,300 L90,385 L60,385 L55,380 Q53,340 55,300 Q60,230 72,200 Q80,185 75,170 Q70,155 60,150 Q40,130 42,90 Q45,60 65,55 L80,52 Q85,50 88,45 Z"
                  fill="none" stroke="var(--color-midnight)" strokeWidth="1.5" opacity="0.3"/>
                {/* Dress overlay */}
                <path d="M85,52 Q80,55 72,60 L60,150 Q58,160 65,165 L70,200 Q60,230 55,280 Q52,310 65,340 L70,345 Q100,350 130,345 L135,340 Q148,310 145,280 Q140,230 130,200 L135,165 Q142,160 140,150 L128,60 Q120,55 115,52 Q112,48 100,46 Q88,48 85,52 Z"
                  fill="var(--color-crimson)" opacity="0.15" stroke="var(--color-crimson)" strokeWidth="1"/>
                {/* Neckline */}
                <path d="M85,52 Q100,65 115,52" fill="none" stroke="var(--color-crimson)" strokeWidth="1.5"/>
                {/* Waist */}
                <path d="M70,200 Q100,190 130,200" fill="none" stroke="var(--color-crimson)" strokeWidth="1" strokeDasharray="3 3"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Section */}
      {completedCount > 0 && (
        <section className="section progress-section">
          <div className="container">
            <div className="progress-banner">
              <div className="progress-info">
                <h3>Welcome Back, Designer! 🎨</h3>
                <p>You've completed {completedCount} of {totalLessons} lessons ({Math.round(progressPercent)}%)</p>
                <div className="progress-bar" style={{ maxWidth: '400px' }}>
                  <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>
              <Link to="/curriculum" className="btn btn-primary">
                Continue Learning →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Learning Path Overview */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">The Journey</span>
            <h2>Your Path to Mastery</h2>
            <p>Five carefully designed levels that take you from absolute beginner to professional fashion designer</p>
          </div>

          <div className="learning-path">
            {levels.map((level, idx) => {
              const levelModules = modules.filter(m => m.level === level.id)
              const totalLevelLessons = levelModules.reduce((acc, m) => acc + m.lessons.length, 0)
              const completedLevelLessons = levelModules.reduce((acc, m) =>
                acc + m.lessons.filter(l => progress?.completedLessons?.includes(l.id)).length, 0)

              return (
                <div key={level.id} className="path-level" style={{ '--level-color': level.color }}>
                  <div className="path-connector">
                    <div className="path-dot" style={{ background: level.color }}>
                      {level.icon}
                    </div>
                    {idx < levels.length - 1 && <div className="path-line" />}
                  </div>
                  <div className="path-content">
                    <div className="path-header">
                      <h3>{level.name}</h3>
                      <span className="path-description">{level.description}</span>
                    </div>
                    <div className="path-modules">
                      {levelModules.map(module => (
                        <Link
                          key={module.id}
                          to={`/module/${module.id}`}
                          className="path-module-card"
                        >
                          <span className="module-icon">{module.icon}</span>
                          <div>
                            <h5>{module.title}</h5>
                            <span className="module-meta">
                              {module.lessons.length} lessons · {module.duration}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="path-progress-info">
                      {completedLevelLessons}/{totalLevelLessons} lessons completed
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Tools Preview */}
      <section className="section tools-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">Hands-On Practice</span>
            <h2>Interactive Design Studio</h2>
            <p>Don't just read about fashion design — practice it. Our interactive tools let you create, experiment, and learn by doing.</p>
          </div>

          <div className="tools-grid">
            {[
              { icon: '✏️', title: 'Drawing Canvas', desc: 'Sketch fashion figures, practice lines, and illustrate designs with multiple tools and guide templates', color: '#e94560' },
              { icon: '📐', title: 'Pattern Maker', desc: 'Create and modify pattern blocks interactively. Drag points, see how changes affect the pattern', color: '#3498db' },
              { icon: '🧵', title: 'Fabric Explorer', desc: 'Explore 8+ fabric types with texture simulations, properties comparison, and design tips', color: '#2ecc71' },
              { icon: '🎨', title: 'Color Theory', desc: 'Build color palettes, explore harmonies, see colors on garments, learn psychology', color: '#9b59b6' },
              { icon: '🪡', title: 'Stitch Simulator', desc: 'Learn 6+ stitch types with animated step-by-step visualizations and pro tips', color: '#f39c12' },
              { icon: '🧍', title: 'Body Proportions', desc: 'Interactive figure with adjustable proportions and body shapes for design practice', color: '#1abc9c' },
              { icon: '🔍', title: 'Design Analyzer', desc: 'Break down any design using the DECODE framework. Practice reverse engineering garments', color: '#e74c3c' },
            ].map((tool, idx) => (
              <Link to="/studio" key={idx} className="tool-card" style={{ '--tool-color': tool.color }}>
                <span className="tool-icon">{tool.icon}</span>
                <h4>{tool.title}</h4>
                <p>{tool.desc}</p>
                <span className="tool-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section philosophy-section">
        <div className="container">
          <div className="philosophy-grid">
            <div className="philosophy-text">
              <span className="section-badge">Our Philosophy</span>
              <h2>Learn to <em>Think</em> Like a Designer</h2>
              <p>
                Most fashion courses teach you how to sew a specific garment. We teach you how to
                <strong> look at any design and understand how it works</strong>. How to break it down
                into patterns. How to modify it. How to create something entirely new.
              </p>
              <div className="philosophy-pillars">
                <div className="pillar">
                  <h4>🔍 Analyze</h4>
                  <p>See any garment and understand its construction, from seams to structure</p>
                </div>
                <div className="pillar">
                  <h4>✂️ Deconstruct</h4>
                  <p>Break any design into its pattern pieces and understand the engineering</p>
                </div>
                <div className="pillar">
                  <h4>✨ Create</h4>
                  <p>Use your knowledge to design original garments at any complexity level</p>
                </div>
              </div>
            </div>
            <div className="philosophy-visual">
              <div className="quote-card">
                <p className="quote-text">
                  "Fashion is not something that exists in dresses only. Fashion is in the sky, in the street.
                  Fashion has to do with ideas, the way we live, what is happening."
                </p>
                <span className="quote-author">— Coco Chanel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container text-center">
          <h2>Ready to Begin Your Journey?</h2>
          <p>Every great fashion designer started exactly where you are now. The only difference is they took the first step.</p>
          <Link to="/module/intro-fashion" className="btn btn-primary btn-lg">
            Start from Lesson 1 →
          </Link>
        </div>
      </section>
    </div>
  )
}

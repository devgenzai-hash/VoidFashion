import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { getModuleById, getLessonById } from '../data/curriculum'
import DrawingCanvas from '../components/DrawingCanvas'
import PatternMaker from '../components/PatternMaker'
import FabricExplorer from '../components/FabricExplorer'
import ColorTheory from '../components/ColorTheory'
import StitchSimulator from '../components/StitchSimulator'
import BodyProportions from '../components/BodyProportions'
import DesignAnalyzer from '../components/DesignAnalyzer'
import './LessonPage.css'

export default function LessonPage({ progress, completeLesson }) {
  const { moduleId, lessonId } = useParams()
  const navigate = useNavigate()
  const module = getModuleById(moduleId)
  const lesson = getLessonById(moduleId, lessonId)
  const [currentSection, setCurrentSection] = useState(0)

  if (!module || !lesson) {
    return (
      <div className="container section text-center">
        <h2>Lesson Not Found</h2>
        <Link to="/curriculum" className="btn btn-primary">← Back to Curriculum</Link>
      </div>
    )
  }

  const sections = lesson.content?.sections || []
  const section = sections[currentSection]
  const isCompleted = progress?.completedLessons?.includes(lesson.id)

  // Find next lesson
  const currentIndex = module.lessons.findIndex(l => l.id === lessonId)
  const nextLesson = module.lessons[currentIndex + 1]
  const prevLesson = module.lessons[currentIndex - 1]

  const handleComplete = () => {
    completeLesson(lesson.id)
    if (nextLesson) {
      navigate(`/lesson/${moduleId}/${nextLesson.id}`)
    }
  }

  const renderInteractive = (interactiveType, canvasMode) => {
    switch (interactiveType) {
      case 'drawing-canvas':
        return <DrawingCanvas mode={canvasMode || 'free'} />
      case 'pattern-maker':
        return <PatternMaker patternType={section?.patternType || 'bodice'} />
      case 'fabric-explorer':
        return <FabricExplorer />
      case 'color-theory':
        return <ColorTheory />
      case 'stitch-simulator':
        return <StitchSimulator />
      case 'body-proportions':
        return <BodyProportions />
      case 'design-analyzer':
        return <DesignAnalyzer />
      case 'industry-map':
        return (
          <div className="industry-map">
            <h4>Fashion Industry Pipeline</h4>
            <div className="pipeline">
              {['💡 Inspiration', '🔍 Research', '✏️ Sketching', '📐 Pattern Making', '🪡 Toile/Muslin', '👗 Sample', '🏭 Production', '📸 Marketing', '🛍️ Retail'].map((step, idx) => (
                <div key={idx} className="pipeline-step">
                  <div className="pipeline-icon">{step.split(' ')[0]}</div>
                  <span>{step.split(' ').slice(1).join(' ')}</span>
                  {idx < 8 && <span className="pipeline-arrow">→</span>}
                </div>
              ))}
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="lesson-page">
      {/* Lesson Header */}
      <div className="lesson-header">
        <div className="container">
          <div className="lesson-breadcrumb">
            <Link to="/curriculum">Curriculum</Link>
            <span>/</span>
            <Link to={`/module/${moduleId}`}>{module.title}</Link>
            <span>/</span>
            <span className="current">{lesson.title}</span>
          </div>
          <div className="lesson-title-row">
            <div>
              <h1>{lesson.title}</h1>
              <div className="lesson-header-meta">
                <span className={`lesson-type-badge type-${lesson.type}`}>
                  {lesson.type === 'theory' && '📖 Theory'}
                  {lesson.type === 'practice' && '✏️ Practice'}
                  {lesson.type === 'interactive' && '🖥️ Interactive'}
                </span>
                <span>⏱ {lesson.duration}</span>
                {isCompleted && <span className="completed-badge">✅ Completed</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Navigation */}
      <div className="container">
        <div className="lesson-layout">
          {/* Section sidebar */}
          <div className="section-nav">
            <h4>Sections</h4>
            {sections.map((sec, idx) => (
              <button
                key={idx}
                className={`section-nav-item ${currentSection === idx ? 'active' : ''}`}
                onClick={() => setCurrentSection(idx)}
              >
                <span className="snav-number">{idx + 1}</span>
                <span className="snav-title">{sec.title}</span>
              </button>
            ))}
          </div>

          {/* Main Content */}
          <div className="lesson-main">
            {section && (
              <div className="section-content animate-fadeIn" key={currentSection}>
                <h2>{section.title}</h2>

                <div className="section-text">
                  {section.text.split('\n').map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {section.keyPoint && (
                  <div className="callout callout-key">
                    <span className="callout-icon">💎</span>
                    <div>
                      <strong>Key Point</strong>
                      <p>{section.keyPoint}</p>
                    </div>
                  </div>
                )}

                {section.tip && (
                  <div className="callout callout-tip">
                    <span className="callout-icon">💡</span>
                    <div>
                      <strong>Pro Tip</strong>
                      <p>{section.tip}</p>
                    </div>
                  </div>
                )}

                {section.exercise && (
                  <div className="callout callout-exercise">
                    <span className="callout-icon">✏️</span>
                    <div>
                      <strong>Exercise</strong>
                      <p>{section.exercise}</p>
                    </div>
                  </div>
                )}

                {/* Interactive Component */}
                {section.interactive && (
                  <div className="interactive-section">
                    <div className="interactive-label">
                      <span>🖥️</span> Interactive: Try it yourself!
                    </div>
                    {renderInteractive(section.interactive, section.canvasMode)}
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="lesson-navigation">
              <div className="nav-left">
                {currentSection > 0 ? (
                  <button
                    className="btn btn-secondary"
                    onClick={() => setCurrentSection(prev => prev - 1)}
                  >
                    ← Previous Section
                  </button>
                ) : prevLesson ? (
                  <Link to={`/lesson/${moduleId}/${prevLesson.id}`} className="btn btn-secondary">
                    ← {prevLesson.title}
                  </Link>
                ) : (
                  <Link to={`/module/${moduleId}`} className="btn btn-secondary">
                    ← Back to Module
                  </Link>
                )}
              </div>
              <div className="nav-right">
                {currentSection < sections.length - 1 ? (
                  <button
                    className="btn btn-primary"
                    onClick={() => setCurrentSection(prev => prev + 1)}
                  >
                    Next Section →
                  </button>
                ) : (
                  <button
                    className="btn btn-gold btn-lg"
                    onClick={handleComplete}
                  >
                    {nextLesson ? '✅ Complete & Next Lesson →' : '✅ Complete Lesson!'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

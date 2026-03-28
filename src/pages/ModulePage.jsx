import { useParams, Link } from 'react-router-dom'
import { getModuleById } from '../data/curriculum'
import './ModulePage.css'

export default function ModulePage({ progress, completeLesson }) {
  const { moduleId } = useParams()
  const module = getModuleById(moduleId)

  if (!module) {
    return (
      <div className="container section text-center">
        <h2>Module Not Found</h2>
        <p>This module doesn't exist yet.</p>
        <Link to="/curriculum" className="btn btn-primary">← Back to Curriculum</Link>
      </div>
    )
  }

  const completedLessons = module.lessons.filter(l =>
    progress?.completedLessons?.includes(l.id)
  ).length

  return (
    <div className="module-page">
      <div className="module-hero">
        <div className="container">
          <Link to="/curriculum" className="back-link">← Back to Curriculum</Link>
          <div className="module-hero-content">
            <span className="module-hero-icon">{module.icon}</span>
            <div>
              <h1>{module.title}</h1>
              <p className="module-hero-subtitle">{module.subtitle}</p>
            </div>
          </div>
          <p className="module-hero-desc">{module.description}</p>
          <div className="module-hero-meta">
            <span>📚 {module.lessons.length} Lessons</span>
            <span>⏱ {module.duration}</span>
            <span>✅ {completedLessons}/{module.lessons.length} Completed</span>
          </div>
        </div>
      </div>

      <div className="container module-content">
        {/* Key Learnings */}
        <div className="key-learnings">
          <h3>🎯 What You'll Learn</h3>
          <div className="learnings-grid">
            {module.keyLearnings?.map((learning, idx) => (
              <div key={idx} className="learning-item">
                <span className="learning-check">✓</span>
                <span>{learning}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Lessons List */}
        <div className="lessons-section">
          <h3>📖 Lessons</h3>
          <div className="lessons-list">
            {module.lessons.map((lesson, idx) => {
              const isCompleted = progress?.completedLessons?.includes(lesson.id)
              return (
                <Link
                  key={lesson.id}
                  to={`/lesson/${module.id}/${lesson.id}`}
                  className={`lesson-card ${isCompleted ? 'completed' : ''}`}
                >
                  <div className="lesson-number">
                    {isCompleted ? '✓' : idx + 1}
                  </div>
                  <div className="lesson-info">
                    <h4>{lesson.title}</h4>
                    <div className="lesson-meta">
                      <span className={`lesson-type type-${lesson.type}`}>
                        {lesson.type === 'theory' && '📖 Theory'}
                        {lesson.type === 'practice' && '✏️ Practice'}
                        {lesson.type === 'interactive' && '🖥️ Interactive'}
                      </span>
                      <span className="lesson-duration">⏱ {lesson.duration}</span>
                    </div>
                  </div>
                  <span className="lesson-arrow">→</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

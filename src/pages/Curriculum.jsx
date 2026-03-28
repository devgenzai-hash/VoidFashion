import { Link } from 'react-router-dom'
import { modules, levels, getLevelProgress } from '../data/curriculum'
import './Curriculum.css'

export default function Curriculum({ progress }) {
  return (
    <div className="curriculum-page">
      <section className="curriculum-hero">
        <div className="container">
          <h1>Complete Curriculum</h1>
          <p>Every skill, technique, and concept you need — from absolute zero to professional fashion designer</p>
        </div>
      </section>

      <section className="container curriculum-content">
        {levels.map(level => {
          const levelModules = modules.filter(m => m.level === level.id)
          const progressPct = getLevelProgress(level.id, progress?.completedLessons || [])

          return (
            <div key={level.id} className="level-section">
              <div className="level-header" style={{ '--level-color': level.color }}>
                <div className="level-icon">{level.icon}</div>
                <div className="level-info">
                  <h2>{level.name}</h2>
                  <p>{level.description}</p>
                  <div className="progress-bar" style={{ maxWidth: '300px' }}>
                    <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
                  </div>
                  <span className="level-progress-text">{Math.round(progressPct)}% complete</span>
                </div>
              </div>

              <div className="level-modules">
                {levelModules.map(module => {
                  const completedLessons = module.lessons.filter(l =>
                    progress?.completedLessons?.includes(l.id)
                  ).length
                  const totalLessons = module.lessons.length
                  const moduleProgress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0

                  return (
                    <Link
                      key={module.id}
                      to={`/module/${module.id}`}
                      className="module-card"
                    >
                      <div className="module-card-header">
                        <span className="module-card-icon">{module.icon}</span>
                        <div className="module-card-badges">
                          <span className={`badge badge-${level.id === 'foundation' ? 'beginner' : level.id === 'core' ? 'intermediate' : level.id === 'pattern' ? 'advanced' : level.id === 'design' ? 'expert' : 'master'}`}>
                            {level.name}
                          </span>
                        </div>
                      </div>
                      <h3>{module.title}</h3>
                      <p className="module-subtitle">{module.subtitle}</p>
                      <p className="module-description">{module.description}</p>
                      <div className="module-card-meta">
                        <span>📚 {totalLessons} lessons</span>
                        <span>⏱ {module.duration}</span>
                      </div>
                      <div className="module-card-progress">
                        <div className="progress-bar">
                          <div className="progress-bar-fill" style={{ width: `${moduleProgress}%` }} />
                        </div>
                        <span>{completedLessons}/{totalLessons} completed</span>
                      </div>
                      <div className="module-card-topics">
                        {module.keyLearnings?.slice(0, 3).map((topic, idx) => (
                          <span key={idx} className="topic-chip">✓ {topic}</span>
                        ))}
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}

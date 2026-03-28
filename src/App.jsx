import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Curriculum from './pages/Curriculum'
import Studio from './pages/Studio'
import LessonPage from './pages/LessonPage'
import ModulePage from './pages/ModulePage'
import './App.css'

function App() {
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('vf-progress')
    return saved ? JSON.parse(saved) : { completedLessons: [], currentModule: 0, totalXP: 0 }
  })

  useEffect(() => {
    localStorage.setItem('vf-progress', JSON.stringify(progress))
  }, [progress])

  const completeLesson = (lessonId) => {
    setProgress(prev => {
      if (prev.completedLessons.includes(lessonId)) return prev
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        totalXP: prev.totalXP + 50
      }
    })
  }

  return (
    <div className="app">
      <Navbar progress={progress} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home progress={progress} />} />
          <Route path="/curriculum" element={<Curriculum progress={progress} />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/module/:moduleId" element={<ModulePage progress={progress} completeLesson={completeLesson} />} />
          <Route path="/lesson/:moduleId/:lessonId" element={<LessonPage progress={progress} completeLesson={completeLesson} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

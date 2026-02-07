import { useState } from 'react'
import SubjectInput from './components/SubjectInput'
import StudyTimetable from './components/StudyTimetable'
import { generateStudyPlan } from './utils/studyPlanner'
import './App.css'

function App() {
  const [subjects, setSubjects] = useState([])
  const [examDate, setExamDate] = useState('')
  const [dailyHours, setDailyHours] = useState(4)
  const [timetable, setTimetable] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleAddSubject = (subject) => {
    setSubjects([...subjects, subject])
  }

  const handleRemoveSubject = (index) => {
    setSubjects(subjects.filter((_, i) => i !== index))
  }

  const handleGenerateTimetable = () => {
    if (subjects.length === 0) {
      alert('Please add at least one subject!')
      return
    }
    if (!examDate) {
      alert('Please select an exam date!')
      return
    }

    setIsGenerating(true)
    
    // Simulate AI processing delay
    setTimeout(() => {
      const plan = generateStudyPlan(subjects, examDate, dailyHours)
      setTimetable(plan)
      setIsGenerating(false)
    }, 1000)
  }

  const handleReset = () => {
    setSubjects([])
    setExamDate('')
    setDailyHours(4)
    setTimetable(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 AI Study Planner</h1>
        <p>Smart study schedule generator powered by AI</p>
      </header>

      <main className="app-main">
        {!timetable ? (
          <div className="input-section">
            <div className="input-card">
              <h2>Study Information</h2>
              
              <div className="form-group">
                <label htmlFor="examDate">Exam Date</label>
                <input
                  type="date"
                  id="examDate"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label htmlFor="dailyHours">
                  Daily Available Hours: <span className="hours-display">{dailyHours} hrs</span>
                </label>
                <input
                  type="range"
                  id="dailyHours"
                  min="1"
                  max="12"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(Number(e.target.value))}
                />
                <div className="range-labels">
                  <span>1 hr</span>
                  <span>12 hrs</span>
                </div>
              </div>

              <SubjectInput
                subjects={subjects}
                onAddSubject={handleAddSubject}
                onRemoveSubject={handleRemoveSubject}
              />

              <button
                className="generate-btn"
                onClick={handleGenerateTimetable}
                disabled={isGenerating}
              >
                {isGenerating ? '🤖 Generating Plan...' : '✨ Generate Study Plan'}
              </button>
            </div>
          </div>
        ) : (
          <div className="timetable-section">
            <StudyTimetable
              timetable={timetable}
              subjects={subjects}
              examDate={examDate}
              dailyHours={dailyHours}
              onReset={handleReset}
            />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Made with ❤️ for students</p>
      </footer>
    </div>
  )
}

export default App

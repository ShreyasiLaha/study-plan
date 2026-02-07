import { useState } from 'react'
import './SubjectInput.css'

function SubjectInput({ subjects, onAddSubject, onRemoveSubject }) {
  const [subjectName, setSubjectName] = useState('')
  const [difficulty, setDifficulty] = useState('medium')
  const [priority, setPriority] = useState('medium')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (subjectName.trim()) {
      onAddSubject({
        id: Date.now(),
        name: subjectName.trim(),
        difficulty, // weak, medium, strong
        priority, // high, medium, low
      })
      setSubjectName('')
      setDifficulty('medium')
      setPriority('medium')
    }
  }

  const getDifficultyEmoji = (difficulty) => {
    switch (difficulty) {
      case 'weak': return '🔴'
      case 'medium': return '🟡'
      case 'strong': return '🟢'
      default: return '🟡'
    }
  }

  const getPriorityEmoji = (priority) => {
    switch (priority) {
      case 'high': return '🔥'
      case 'medium': return '⭐'
      case 'low': return '📌'
      default: return '⭐'
    }
  }

  return (
    <div className="subject-input">
      <h3>Subjects</h3>
      
      <form onSubmit={handleSubmit} className="subject-form">
        <div className="form-row">
          <input
            type="text"
            placeholder="Subject name (e.g., Mathematics)"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            className="subject-name-input"
          />
        </div>

        <div className="form-row">
          <div className="select-group">
            <label>Difficulty Level</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="weak">🔴 Weak (Needs more time)</option>
              <option value="medium">🟡 Medium</option>
              <option value="strong">🟢 Strong (Less time needed)</option>
            </select>
          </div>

          <div className="select-group">
            <label>Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="high">🔥 High Priority</option>
              <option value="medium">⭐ Medium Priority</option>
              <option value="low">📌 Low Priority</option>
            </select>
          </div>
        </div>

        <button type="submit" className="add-subject-btn">
          ➕ Add Subject
        </button>
      </form>

      {subjects.length > 0 && (
        <div className="subjects-list">
          <h4>Added Subjects ({subjects.length})</h4>
          <div className="subjects-grid">
            {subjects.map((subject, index) => (
              <div key={subject.id} className="subject-card">
                <div className="subject-info">
                  <span className="subject-name">{subject.name}</span>
                  <div className="subject-badges">
                    <span className="badge difficulty">
                      {getDifficultyEmoji(subject.difficulty)} {subject.difficulty}
                    </span>
                    <span className="badge priority">
                      {getPriorityEmoji(subject.priority)} {subject.priority}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => onRemoveSubject(index)}
                  className="remove-btn"
                  aria-label="Remove subject"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SubjectInput

import './StudyTimetable.css'

function StudyTimetable({ timetable, subjects, examDate, dailyHours, onReset }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const getDaysUntilExam = () => {
    const today = new Date()
    const exam = new Date(examDate)
    const diffTime = exam - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getSubjectColor = (subjectName) => {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
      '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'
    ]
    const index = subjects.findIndex(s => s.name === subjectName)
    return colors[index % colors.length]
  }

  const daysUntilExam = getDaysUntilExam()

  return (
    <div className="timetable-container">
      <div className="timetable-header">
        <div className="header-info">
          <h2>📅 Your Study Plan</h2>
          <div className="plan-summary">
            <div className="summary-item">
              <span className="summary-label">Exam Date:</span>
              <span className="summary-value">{formatDate(examDate)}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Days Remaining:</span>
              <span className="summary-value">{daysUntilExam} days</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Daily Hours:</span>
              <span className="summary-value">{dailyHours} hrs/day</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Total Hours:</span>
              <span className="summary-value">{daysUntilExam * dailyHours} hrs</span>
            </div>
          </div>
        </div>
        <button onClick={onReset} className="reset-btn">
          🔄 Create New Plan
        </button>
      </div>

      <div className="timetable-content">
        <div className="weekly-view">
          {timetable.weeklySchedule.map((week, weekIndex) => (
            <div key={weekIndex} className="week-card">
              <h3 className="week-title">Week {weekIndex + 1}</h3>
              <div className="days-grid">
                {week.days.map((day, dayIndex) => (
                  <div key={dayIndex} className="day-card">
                    <div className="day-header">
                      <span className="day-name">{day.dayName}</span>
                      <span className="day-date">{day.date}</span>
                    </div>
                    <div className="day-sessions">
                      {day.sessions.map((session, sessionIndex) => (
                        <div
                          key={sessionIndex}
                          className="session-block"
                          style={{ borderLeftColor: getSubjectColor(session.subject) }}
                        >
                          <div className="session-time">
                            {session.startTime} - {session.endTime}
                          </div>
                          <div className="session-subject" style={{ color: getSubjectColor(session.subject) }}>
                            {session.subject}
                          </div>
                          <div className="session-topic">{session.topic}</div>
                        </div>
                      ))}
                      {day.sessions.length === 0 && (
                        <div className="no-session">Rest Day 🎉</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="subject-breakdown">
          <h3>📊 Subject Breakdown</h3>
          <div className="breakdown-grid">
            {timetable.subjectAllocation.map((allocation) => (
              <div key={allocation.subject} className="breakdown-card">
                <div
                  className="breakdown-header"
                  style={{ backgroundColor: getSubjectColor(allocation.subject) }}
                >
                  <span className="breakdown-subject">{allocation.subject}</span>
                </div>
                <div className="breakdown-content">
                  <div className="breakdown-stat">
                    <span className="stat-label">Total Hours:</span>
                    <span className="stat-value">{allocation.totalHours} hrs</span>
                  </div>
                  <div className="breakdown-stat">
                    <span className="stat-label">Sessions:</span>
                    <span className="stat-value">{allocation.sessions} sessions</span>
                  </div>
                  <div className="breakdown-stat">
                    <span className="stat-label">Hours/Week:</span>
                    <span className="stat-value">{allocation.hoursPerWeek.toFixed(1)} hrs</span>
                  </div>
                  <div className="breakdown-stat">
                    <span className="stat-label">Focus:</span>
                    <span className="stat-value">{allocation.focus}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="study-tips">
          <h3>💡 Study Tips</h3>
          <ul>
            {timetable.tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default StudyTimetable

// Mock AI logic for generating smart study plans

export function generateStudyPlan(subjects, examDate, dailyHours) {
  const today = new Date()
  const exam = new Date(examDate)
  const daysUntilExam = Math.ceil((exam - today) / (1000 * 60 * 60 * 24))
  const weeks = Math.ceil(daysUntilExam / 7)
  const totalHours = daysUntilExam * dailyHours

  // Calculate subject priorities and time allocation
  const subjectWeights = subjects.map(subject => {
    let weight = 1
    
    // Weak subjects get more weight
    if (subject.difficulty === 'weak') weight += 2
    else if (subject.difficulty === 'medium') weight += 1
    else weight += 0.5
    
    // High priority subjects get more weight
    if (subject.priority === 'high') weight += 1.5
    else if (subject.priority === 'medium') weight += 1
    else weight += 0.5
    
    return { subject: subject.name, weight, difficulty: subject.difficulty, priority: subject.priority }
  })

  const totalWeight = subjectWeights.reduce((sum, s) => sum + s.weight, 0)
  
  // Allocate hours to each subject
  const subjectAllocation = subjectWeights.map(({ subject, weight, difficulty, priority }) => {
    const allocatedHours = Math.round((weight / totalWeight) * totalHours)
    const sessions = Math.ceil(allocatedHours / 2) // Assume 2-hour sessions
    const hoursPerWeek = allocatedHours / weeks
    
    let focus = ''
    if (difficulty === 'weak' && priority === 'high') {
      focus = 'Intensive Review'
    } else if (difficulty === 'weak') {
      focus = 'Foundation Building'
    } else if (priority === 'high') {
      focus = 'Advanced Practice'
    } else {
      focus = 'Regular Review'
    }
    
    return {
      subject,
      totalHours: allocatedHours,
      sessions,
      hoursPerWeek,
      focus,
      weight,
    }
  })

  // Generate weekly schedule
  const weeklySchedule = []
  const sessionTopics = {
    'Mathematics': ['Algebra', 'Calculus', 'Geometry', 'Statistics', 'Problem Solving'],
    'Physics': ['Mechanics', 'Thermodynamics', 'Electromagnetism', 'Optics', 'Modern Physics'],
    'Chemistry': ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry', 'Lab Work'],
    'Biology': ['Cell Biology', 'Genetics', 'Ecology', 'Human Anatomy', 'Evolution'],
    'History': ['Ancient History', 'Medieval Period', 'Modern History', 'World Wars'],
    'English': ['Grammar', 'Literature', 'Writing', 'Comprehension', 'Vocabulary'],
    'Computer Science': ['Programming', 'Data Structures', 'Algorithms', 'Database', 'Networking'],
  }

  let currentDate = new Date(today)
  let subjectIndex = 0
  const subjectQueue = [...subjectAllocation].sort((a, b) => b.weight - a.weight)
  
  for (let week = 0; week < weeks; week++) {
    const weekDays = []
    
    for (let day = 0; day < 7 && currentDate <= exam; day++) {
      const dayName = currentDate.toLocaleDateString('en-US', { weekday: 'long' })
      const date = currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      
      // Skip if past exam date
      if (currentDate > exam) break
      
      // Generate sessions for the day
      const sessions = []
      let hoursUsed = 0
      let sessionStartHour = 9 // Start at 9 AM
      
      // Distribute subjects throughout the day
      const subjectsForDay = getSubjectsForDay(subjectQueue, dailyHours, day)
      
      subjectsForDay.forEach((allocation) => {
        const subject = allocation.subject
        const sessionDuration = 2 // 2-hour sessions
        const topics = sessionTopics[subject] || ['Review', 'Practice', 'Theory', 'Problems']
        
        if (hoursUsed + sessionDuration <= dailyHours) {
          const startTime = formatTime(sessionStartHour)
          const endTime = formatTime(sessionStartHour + sessionDuration)
          
          sessions.push({
            subject,
            startTime,
            endTime,
            topic: topics[Math.floor(Math.random() * topics.length)],
          })
          
          hoursUsed += sessionDuration
          sessionStartHour += sessionDuration + 1 // 1 hour break
        }
      })
      
      weekDays.push({
        dayName,
        date,
        sessions,
      })
      
      currentDate.setDate(currentDate.getDate() + 1)
    }
    
    weeklySchedule.push({ days: weekDays })
  }

  // Generate study tips
  const tips = [
    'Take regular breaks every 2 hours to maintain focus',
    'Review weak subjects during your peak concentration hours',
    'Use active recall techniques instead of passive reading',
    'Practice past papers for better exam preparation',
    'Maintain a consistent sleep schedule for better retention',
    'Use spaced repetition for long-term memory',
    'Stay hydrated and eat nutritious meals',
    'Create summary notes for quick revision before exams',
  ]

  return {
    weeklySchedule,
    subjectAllocation,
    tips,
    totalDays: daysUntilExam,
    totalHours,
  }
}

function getSubjectsForDay(subjectQueue, dailyHours, dayIndex) {
  // Rotate subjects to ensure all get covered
  const shuffled = [...subjectQueue]
  const daySubjects = []
  let hoursAllocated = 0
  
  // Prioritize weak subjects
  const weakSubjects = shuffled.filter(s => s.focus === 'Intensive Review' || s.focus === 'Foundation Building')
  const otherSubjects = shuffled.filter(s => !weakSubjects.includes(s))
  
  // Mix weak and other subjects
  const mixed = []
  for (let i = 0; i < Math.max(weakSubjects.length, otherSubjects.length); i++) {
    if (i < weakSubjects.length) mixed.push(weakSubjects[i])
    if (i < otherSubjects.length) mixed.push(otherSubjects[i])
  }
  
  for (const subject of mixed) {
    if (hoursAllocated >= dailyHours) break
    const hours = Math.min(2, dailyHours - hoursAllocated)
    if (hours > 0) {
      daySubjects.push({ ...subject, hoursForDay: hours })
      hoursAllocated += hours
    }
  }
  
  return daySubjects.slice(0, Math.ceil(dailyHours / 2)) // Max subjects per day
}

function formatTime(hour) {
  const period = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour
  return `${displayHour}:00 ${period}`
}

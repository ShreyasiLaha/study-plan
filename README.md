# 📚 AI Study Planner

A smart, AI-powered web application that generates personalized study timetables based on your subjects, exam dates, and available study hours.

## ✨ Features

- **Smart Timetable Generation**: Automatically creates a study schedule based on your inputs
- **Subject Prioritization**: Prioritizes weak subjects and high-priority topics
- **Difficulty-Based Allocation**: Allocates more time to subjects you find challenging
- **Weekly View**: See your study plan organized by weeks
- **Subject Breakdown**: Detailed statistics for each subject
- **Clean UI**: Student-friendly, modern interface with beautiful gradients
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📖 How to Use

1. **Enter Exam Date**: Select when your exam is scheduled
2. **Set Daily Hours**: Adjust the slider to set how many hours you can study per day
3. **Add Subjects**: 
   - Enter subject name
   - Select difficulty level (Weak/Medium/Strong)
   - Set priority (High/Medium/Low)
   - Click "Add Subject"
4. **Generate Plan**: Click "Generate Study Plan" to create your personalized timetable
5. **Review Schedule**: View your weekly schedule, subject breakdown, and study tips

## 🧠 How It Works

The app uses intelligent algorithms to:

- **Calculate Time Allocation**: Distributes available study hours based on:
  - Subject difficulty (weak subjects get more time)
  - Priority level (high priority subjects get more focus)
  - Days until exam
  
- **Generate Sessions**: Creates 2-hour study sessions with:
  - Optimal time slots throughout the day
  - Subject rotation to prevent burnout
  - Focus on weak subjects during peak hours

- **Prioritize Learning**: Automatically:
  - Allocates more sessions to difficult subjects
  - Balances review and new material
  - Includes rest days for better retention

## 🛠️ Technology Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **CSS3**: Custom styling with gradients and animations
- **JavaScript**: Mock AI logic for smart planning

## 📁 Project Structure

```
study-plan/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx          # Entry point
│   ├── App.jsx           # Main app component
│   ├── App.css           # App styles
│   ├── index.css         # Global styles
│   ├── components/
│   │   ├── SubjectInput.jsx      # Subject input form
│   │   ├── SubjectInput.css
│   │   ├── StudyTimetable.jsx    # Timetable display
│   │   └── StudyTimetable.css
│   └── utils/
│       └── studyPlanner.js       # AI logic for plan generation
└── README.md
```

## 🎨 Features Explained

### Smart Prioritization
- Weak subjects with high priority get the most time
- The algorithm uses weighted allocation to ensure balanced coverage
- Automatically adjusts based on days remaining until exam

### Session Management
- 2-hour focused study sessions
- Built-in breaks between sessions
- Time slots optimized for concentration

### Visual Feedback
- Color-coded subjects for easy identification
- Progress tracking with hours and sessions
- Beautiful, modern UI with smooth animations

## 🔮 Future Enhancements

- Integration with real AI APIs (OpenAI, etc.)
- Export timetable to PDF/Calendar
- Progress tracking and reminders
- Study notes integration
- Pomodoro timer integration
- Mobile app version

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

Made with ❤️ for students who want to study smarter, not harder!

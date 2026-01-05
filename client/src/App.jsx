import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import Instructors from './pages/Instructors'
import Courses from './pages/Courses'
import Exams from './pages/Exams'
import Grades from './pages/Grades'
import Attendance from './pages/Attendance'
import Departments from './pages/Departments'
import Classrooms from './pages/Classrooms'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/instructors" element={<Instructors />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/grades" element={<Grades />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/classrooms" element={<Classrooms />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App


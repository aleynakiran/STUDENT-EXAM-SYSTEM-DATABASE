import express from 'express';
import Database from 'better-sqlite3';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

// Middleware
app.use(cors());
app.use(express.json());

// SQLite Database Connection
const dbPath = path.join(__dirname, 'studentexamsystem.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Test database connection
try {
  db.prepare('SELECT 1').get();
  console.log('✅ Connected to SQLite database');
} catch (err) {
  console.error('❌ Database connection error:', err.message);
  process.exit(1);
}

// ==================== API ENDPOINTS ====================

// Dashboard Statistics
app.get('/api/dashboard/stats', (req, res) => {
  try {
    // Total Students
    const studentsResult = db.prepare('SELECT COUNT(*) as total FROM student').get();
    const totalStudents = studentsResult.total;

    // Total Courses
    const coursesResult = db.prepare('SELECT COUNT(*) as total FROM course').get();
    const totalCourses = coursesResult.total;

    // Average Grade
    const gradesResult = db.prepare('SELECT AVG(score) as avg FROM grade').get();
    const avgGrade = gradesResult?.avg || 0;

    // Recent Activities (last 5 enrollments)
    const activities = db.prepare(`
      SELECT 
        e.enrollment_id,
        s.first_name,
        s.last_name,
        c.course_name,
        e.enrollment_date,
        e.semester
      FROM enrollment e
      JOIN student s ON e.student_id = s.student_id
      JOIN course c ON e.course_id = c.course_id
      ORDER BY e.enrollment_date DESC
      LIMIT 5
    `).all();

    res.json({
      totalStudents,
      totalCourses,
      avgGrade: parseFloat(avgGrade).toFixed(2),
      recentActivities: activities
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: error.message });
  }
});

// Departments
app.get('/api/departments', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM department ORDER BY dept_id').all();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching departments:', error);
    res.status(500).json({ error: error.message });
  }
});

// Classrooms
app.get('/api/classrooms', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM classroom ORDER BY classroom_id').all();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching classrooms:', error);
    res.status(500).json({ error: error.message });
  }
});

// Students (with department name)
app.get('/api/students', (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT 
        s.student_id,
        s.first_name,
        s.last_name,
        s.email,
        s.phone,
        s.dept_id,
        d.dept_name,
        d.faculty_name
      FROM student s
      LEFT JOIN department d ON s.dept_id = d.dept_id
      ORDER BY s.student_id
    `).all();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ error: error.message });
  }
});

// Instructors (with department name)
app.get('/api/instructors', (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT 
        i.instructor_id,
        i.first_name,
        i.last_name,
        i.email,
        i.office,
        i.dept_id,
        d.dept_name,
        d.faculty_name
      FROM instructor i
      LEFT JOIN department d ON i.dept_id = d.dept_id
      ORDER BY i.instructor_id
    `).all();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching instructors:', error);
    res.status(500).json({ error: error.message });
  }
});

// Courses (with instructor and classroom info)
app.get('/api/courses', (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT 
        c.course_id,
        c.course_code,
        c.course_name,
        c.credit,
        c.dept_id,
        c.instructor_id,
        c.classroom_id,
        d.dept_name,
        (i.first_name || ' ' || i.last_name) as instructor_name,
        cl.room_code,
        cl.building_name,
        cl.capacity
      FROM course c
      LEFT JOIN department d ON c.dept_id = d.dept_id
      LEFT JOIN instructor i ON c.instructor_id = i.instructor_id
      LEFT JOIN classroom cl ON c.classroom_id = cl.classroom_id
      ORDER BY c.course_id
    `).all();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ error: error.message });
  }
});

// Enrollments (with student and course info)
app.get('/api/enrollments', (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT 
        e.enrollment_id,
        e.student_id,
        e.course_id,
        e.semester,
        e.enrollment_date,
        (s.first_name || ' ' || s.last_name) as student_name,
        s.email as student_email,
        c.course_code,
        c.course_name,
        c.credit
      FROM enrollment e
      LEFT JOIN student s ON e.student_id = s.student_id
      LEFT JOIN course c ON e.course_id = c.course_id
      ORDER BY e.enrollment_date DESC
    `).all();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching enrollments:', error);
    res.status(500).json({ error: error.message });
  }
});

// Exams (with course info)
app.get('/api/exams', (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT 
        e.exam_id,
        e.course_id,
        e.exam_type,
        e.exam_date,
        e.max_score,
        c.course_code,
        c.course_name,
        c.credit
      FROM exam e
      LEFT JOIN course c ON e.course_id = c.course_id
      ORDER BY e.exam_date DESC
    `).all();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching exams:', error);
    res.status(500).json({ error: error.message });
  }
});

// Grades (with student, exam, and course info)
app.get('/api/grades', (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT 
        g.grade_id,
        g.student_id,
        g.exam_id,
        g.score,
        (s.first_name || ' ' || s.last_name) as student_name,
        s.email as student_email,
        e.exam_type,
        e.exam_date,
        e.max_score,
        c.course_code,
        c.course_name
      FROM grade g
      LEFT JOIN student s ON g.student_id = s.student_id
      LEFT JOIN exam e ON g.exam_id = e.exam_id
      LEFT JOIN course c ON e.course_id = c.course_id
      ORDER BY e.exam_date DESC, g.score DESC
    `).all();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching grades:', error);
    res.status(500).json({ error: error.message });
  }
});

// Attendance (with student and course info)
app.get('/api/attendance', (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT 
        a.attendance_id,
        a.student_id,
        a.course_id,
        a.lecture_date,
        a.status,
        (s.first_name || ' ' || s.last_name) as student_name,
        s.email as student_email,
        c.course_code,
        c.course_name
      FROM attendance a
      LEFT JOIN student s ON a.student_id = s.student_id
      LEFT JOIN course c ON a.course_id = c.course_id
      ORDER BY a.lecture_date DESC
    `).all();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


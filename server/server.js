import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection Pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'A.19802002a',
  database: 'studentexamsystem',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Connected to MySQL database');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Database connection error:', err.message);
  });

// ==================== API ENDPOINTS ====================

// Dashboard Statistics
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    // Total Students
    const [studentsResult] = await pool.execute('SELECT COUNT(*) as total FROM student');
    const totalStudents = studentsResult[0].total;

    // Total Courses
    const [coursesResult] = await pool.execute('SELECT COUNT(*) as total FROM course');
    const totalCourses = coursesResult[0].total;

    // Average Grade
    const [gradesResult] = await pool.execute('SELECT AVG(score) as avg FROM grade');
    const avgGrade = gradesResult[0].avg || 0;

    // Recent Activities (last 5 enrollments)
    const [activities] = await pool.execute(`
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
    `);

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
app.get('/api/departments', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM department ORDER BY dept_id');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching departments:', error);
    res.status(500).json({ error: error.message });
  }
});

// Classrooms
app.get('/api/classrooms', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM classroom ORDER BY classroom_id');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching classrooms:', error);
    res.status(500).json({ error: error.message });
  }
});

// Students (with department name)
app.get('/api/students', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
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
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ error: error.message });
  }
});

// Instructors (with department name)
app.get('/api/instructors', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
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
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching instructors:', error);
    res.status(500).json({ error: error.message });
  }
});

// Courses (with instructor and classroom info)
app.get('/api/courses', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        c.course_id,
        c.course_code,
        c.course_name,
        c.credit,
        c.dept_id,
        c.instructor_id,
        c.classroom_id,
        d.dept_name,
        CONCAT(i.first_name, ' ', i.last_name) as instructor_name,
        cl.room_code,
        cl.building_name,
        cl.capacity
      FROM course c
      LEFT JOIN department d ON c.dept_id = d.dept_id
      LEFT JOIN instructor i ON c.instructor_id = i.instructor_id
      LEFT JOIN classroom cl ON c.classroom_id = cl.classroom_id
      ORDER BY c.course_id
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ error: error.message });
  }
});

// Enrollments (with student and course info)
app.get('/api/enrollments', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        e.enrollment_id,
        e.student_id,
        e.course_id,
        e.semester,
        e.enrollment_date,
        CONCAT(s.first_name, ' ', s.last_name) as student_name,
        s.email as student_email,
        c.course_code,
        c.course_name,
        c.credit
      FROM enrollment e
      LEFT JOIN student s ON e.student_id = s.student_id
      LEFT JOIN course c ON e.course_id = c.course_id
      ORDER BY e.enrollment_date DESC
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching enrollments:', error);
    res.status(500).json({ error: error.message });
  }
});

// Exams (with course info)
app.get('/api/exams', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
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
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching exams:', error);
    res.status(500).json({ error: error.message });
  }
});

// Grades (with student, exam, and course info)
app.get('/api/grades', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        g.grade_id,
        g.student_id,
        g.exam_id,
        g.score,
        CONCAT(s.first_name, ' ', s.last_name) as student_name,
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
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching grades:', error);
    res.status(500).json({ error: error.message });
  }
});

// Attendance (with student and course info)
app.get('/api/attendance', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        a.attendance_id,
        a.student_id,
        a.course_id,
        a.lecture_date,
        a.status,
        CONCAT(s.first_name, ' ', s.last_name) as student_name,
        s.email as student_email,
        c.course_code,
        c.course_name
      FROM attendance a
      LEFT JOIN student s ON a.student_id = s.student_id
      LEFT JOIN course c ON a.course_id = c.course_id
      ORDER BY a.lecture_date DESC
    `);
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


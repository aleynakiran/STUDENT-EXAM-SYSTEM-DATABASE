-- Student Information and Exam System Database Schema
-- Database: studentexamsystem

CREATE DATABASE IF NOT EXISTS studentexamsystem;
USE studentexamsystem;

-- ==================== TABLES ====================

-- Department Table
CREATE TABLE IF NOT EXISTS department (
    dept_id INT PRIMARY KEY AUTO_INCREMENT,
    dept_name VARCHAR(100) NOT NULL,
    faculty_name VARCHAR(100) NOT NULL
);

-- Classroom Table
CREATE TABLE IF NOT EXISTS classroom (
    classroom_id INT PRIMARY KEY AUTO_INCREMENT,
    room_code VARCHAR(50) NOT NULL,
    building_name VARCHAR(100) NOT NULL,
    capacity INT NOT NULL
);

-- Student Table
CREATE TABLE IF NOT EXISTS student (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE SET NULL
);

-- Instructor Table
CREATE TABLE IF NOT EXISTS instructor (
    instructor_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    office VARCHAR(50),
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE SET NULL
);

-- Course Table
CREATE TABLE IF NOT EXISTS course (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_code VARCHAR(20) NOT NULL,
    course_name VARCHAR(100) NOT NULL,
    credit INT NOT NULL,
    dept_id INT,
    instructor_id INT,
    classroom_id INT,
    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE SET NULL,
    FOREIGN KEY (instructor_id) REFERENCES instructor(instructor_id) ON DELETE SET NULL,
    FOREIGN KEY (classroom_id) REFERENCES classroom(classroom_id) ON DELETE SET NULL
);

-- Enrollment Table
CREATE TABLE IF NOT EXISTS enrollment (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    semester VARCHAR(20) NOT NULL,
    enrollment_date DATE NOT NULL,
    FOREIGN KEY (student_id) REFERENCES student(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES course(course_id) ON DELETE CASCADE,
    UNIQUE KEY unique_enrollment (student_id, course_id, semester)
);

-- Exam Table
CREATE TABLE IF NOT EXISTS exam (
    exam_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    exam_type VARCHAR(50) NOT NULL,
    exam_date DATE NOT NULL,
    max_score DECIMAL(5,2) NOT NULL,
    FOREIGN KEY (course_id) REFERENCES course(course_id) ON DELETE CASCADE
);

-- Grade Table
CREATE TABLE IF NOT EXISTS grade (
    grade_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    exam_id INT NOT NULL,
    score DECIMAL(5,2) NOT NULL,
    FOREIGN KEY (student_id) REFERENCES student(student_id) ON DELETE CASCADE,
    FOREIGN KEY (exam_id) REFERENCES exam(exam_id) ON DELETE CASCADE,
    UNIQUE KEY unique_grade (student_id, exam_id)
);

-- Attendance Table
CREATE TABLE IF NOT EXISTS attendance (
    attendance_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    lecture_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL,
    FOREIGN KEY (student_id) REFERENCES student(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES course(course_id) ON DELETE CASCADE
);

-- ==================== SAMPLE DATA (Optional) ====================

-- Insert sample departments
INSERT INTO department (dept_name, faculty_name) VALUES
('Computer Science', 'Engineering'),
('Mathematics', 'Science'),
('Physics', 'Science'),
('Business Administration', 'Business');

-- Insert sample classrooms
INSERT INTO classroom (room_code, building_name, capacity) VALUES
('A101', 'Main Building', 50),
('A102', 'Main Building', 40),
('B201', 'Science Building', 60),
('B202', 'Science Building', 45),
('C301', 'Engineering Building', 55);

-- Insert sample instructors
INSERT INTO instructor (first_name, last_name, email, office, dept_id) VALUES
('John', 'Smith', 'john.smith@university.edu', 'A-201', 1),
('Sarah', 'Johnson', 'sarah.johnson@university.edu', 'A-202', 1),
('Michael', 'Brown', 'michael.brown@university.edu', 'B-301', 2),
('Emily', 'Davis', 'emily.davis@university.edu', 'B-302', 3),
('David', 'Wilson', 'david.wilson@university.edu', 'C-401', 4);

-- Insert sample students
INSERT INTO student (first_name, last_name, email, phone, dept_id) VALUES
('Alice', 'Anderson', 'alice.anderson@student.edu', '555-0101', 1),
('Bob', 'Brown', 'bob.brown@student.edu', '555-0102', 1),
('Charlie', 'Clark', 'charlie.clark@student.edu', '555-0103', 2),
('Diana', 'Davis', 'diana.davis@student.edu', '555-0104', 2),
('Edward', 'Evans', 'edward.evans@student.edu', '555-0105', 3);

-- Insert sample courses
INSERT INTO course (course_code, course_name, credit, dept_id, instructor_id, classroom_id) VALUES
('CS101', 'Introduction to Programming', 3, 1, 1, 1),
('CS201', 'Data Structures', 4, 1, 2, 2),
('MATH101', 'Calculus I', 4, 2, 3, 3),
('PHYS101', 'General Physics', 3, 3, 4, 4),
('BUS101', 'Introduction to Business', 3, 4, 5, 5);

-- Insert sample enrollments
INSERT INTO enrollment (student_id, course_id, semester, enrollment_date) VALUES
(1, 1, 'Fall 2024', '2024-09-01'),
(1, 2, 'Fall 2024', '2024-09-01'),
(2, 1, 'Fall 2024', '2024-09-02'),
(2, 3, 'Fall 2024', '2024-09-02'),
(3, 3, 'Fall 2024', '2024-09-03'),
(3, 4, 'Fall 2024', '2024-09-03'),
(4, 4, 'Fall 2024', '2024-09-04'),
(5, 5, 'Fall 2024', '2024-09-05');

-- Insert sample exams
INSERT INTO exam (course_id, exam_type, exam_date, max_score) VALUES
(1, 'Midterm', '2024-10-15', 100.00),
(1, 'Final', '2024-12-20', 100.00),
(2, 'Midterm', '2024-10-20', 100.00),
(3, 'Midterm', '2024-10-18', 100.00),
(4, 'Final', '2024-12-22', 100.00);

-- Insert sample grades
INSERT INTO grade (student_id, exam_id, score) VALUES
(1, 1, 85.50),
(1, 2, 90.00),
(2, 1, 78.00),
(1, 3, 88.50),
(3, 4, 92.00),
(4, 5, 87.75);

-- Insert sample attendance
INSERT INTO attendance (student_id, course_id, lecture_date, status) VALUES
(1, 1, '2024-09-05', 'Present'),
(1, 1, '2024-09-12', 'Present'),
(1, 1, '2024-09-19', 'Absent'),
(2, 1, '2024-09-05', 'Present'),
(2, 1, '2024-09-12', 'Present'),
(3, 3, '2024-09-10', 'Present'),
(3, 3, '2024-09-17', 'Present'),
(4, 4, '2024-09-08', 'Present');



# Student Information and Exam System - Admin Dashboard

A modern, full-stack web application for managing student information and exam data.

## Tech Stack

- **Frontend:** React (Vite) + Tailwind CSS + Lucide React
- **Backend:** Node.js + Express
- **Database:** MySQL (mysql2)

## Project Structure

```
cihan_db/
├── client/          # React frontend application
├── server/          # Express backend API
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MySQL Server (v8.0 or higher)

### 🚀 Hızlı Kurulum (Otomatik)

Proje kök dizininde otomatik kurulum scriptini çalıştırın:

```bash
./setup.sh
```

Bu script otomatik olarak:
- ✅ Backend ve frontend bağımlılıklarını yükler
- ✅ Veritabanını oluşturur (`database.sql`)
- ✅ MySQL şifresini `server.js` dosyasına günceller

**Not:** Script MySQL şifrenizi soracaktır.

### 📝 Manuel Kurulum

#### 1. Database Setup

Veritabanını manuel oluşturmak için:

```bash
mysql -u root -p < database.sql
```

Veya MySQL shell içinde:
```sql
source database.sql
```

#### 2. Install Backend Dependencies

```bash
cd server
npm install
```

#### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

#### 4. MySQL Şifresini Güncelle

`server/server.js` dosyasındaki MySQL şifresini güncelleyin:
```javascript
password: 'YOUR_MYSQL_PASSWORD',
```

#### 5. Start the Backend Server

```bash
cd server
npm start
# or for development with auto-reload:
npm run dev
```

The server will run on `http://localhost:5002`

#### 6. Start the Frontend Development Server

```bash
cd client
npm run dev
```

The frontend will run on `http://localhost:3000` (or another port if 3000 is in use)

## Features

- **Dashboard:** Overview with statistics and recent activities
- **Students:** View all students with department information
- **Instructors:** View all instructors with department information
- **Courses:** View all courses with instructor and classroom details
- **Exams:** View all exams with course information
- **Grades:** View all grades with student and exam details
- **Attendance:** View attendance records with student and course information
- **Departments:** View all departments
- **Classrooms:** View all classrooms

## API Endpoints

All endpoints are prefixed with `/api`:

- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/students` - All students (with department info)
- `GET /api/instructors` - All instructors (with department info)
- `GET /api/courses` - All courses (with instructor and classroom info)
- `GET /api/exams` - All exams (with course info)
- `GET /api/grades` - All grades (with student, exam, and course info)
- `GET /api/attendance` - All attendance records (with student and course info)
- `GET /api/departments` - All departments
- `GET /api/classrooms` - All classrooms
- `GET /api/enrollments` - All enrollments (with student and course info)

## Notes

- The application is read-only (GET endpoints only)
- All API queries use JOINs to display related information (e.g., department names instead of IDs)
- The frontend uses React Router for navigation
- Tailwind CSS provides a modern, responsive design


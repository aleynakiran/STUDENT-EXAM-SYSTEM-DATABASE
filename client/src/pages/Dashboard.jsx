import { useEffect, useState } from 'react'
import { Users, BookOpen, Award, Activity } from 'lucide-react'
import axios from 'axios'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    avgGrade: 0,
    recentActivities: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/dashboard/stats')
      setStats(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching dashboard stats:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Students</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.totalStudents}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Users className="text-blue-600" size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Courses</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.totalCourses}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <BookOpen className="text-green-600" size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Average Grade</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.avgGrade}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <Award className="text-purple-600" size={32} />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="text-gray-600" size={24} />
          <h2 className="text-xl font-bold text-gray-800">Recent Activities</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-3 text-gray-600 font-semibold">Student</th>
                <th className="text-left p-3 text-gray-600 font-semibold">Course</th>
                <th className="text-left p-3 text-gray-600 font-semibold">Semester</th>
                <th className="text-left p-3 text-gray-600 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentActivities.length > 0 ? (
                stats.recentActivities.map((activity) => (
                  <tr key={activity.enrollment_id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-3 text-gray-800">
                      {activity.first_name} {activity.last_name}
                    </td>
                    <td className="p-3 text-gray-800">{activity.course_name}</td>
                    <td className="p-3 text-gray-600">{activity.semester}</td>
                    <td className="p-3 text-gray-600">
                      {new Date(activity.enrollment_date).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-3 text-center text-gray-500">
                    No recent activities
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}


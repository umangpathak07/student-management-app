import { useState, useEffect } from 'react'
import './App.css'
import api from './api'

import StatCard from './components/StatCard'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Admin from './components/admin/Admin'
import Courses from './components/Courses'

function App() {
  const [students, setStudents] = useState([])

  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem('courses')

      return saved ? JSON.parse(saved) : [
        { id: 1, name: 'Bachelor of Computer Applications', code: 'BCA', duration: '3 Years' },
        { id: 2, name: 'Bachelor of Business Administration', code: 'BBA', duration: '3 Years' },
        { id: 3, name: 'Master of Computer Applications', code: 'MCA', duration: '2 Years' },
        { id: 4, name: 'Master of Business Administration', code: 'MBA', duration: '2 Years' }
      ]
    } catch {
      return []
    }
  })

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [course, setCourse] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [activePage, setActivePage] = useState('dashboard')

  // Fetch students from backend
  async function loadStudents() {
    try {
      const response = await api.get('/students')
      setStudents(response.data.students || [])
    } catch (error) {
      console.error('Error loading students:', error)
      alert('Unable to load students. Please check your backend server.')
    }
  }

  useEffect(() => {
    loadStudents()
  }, [])

  // Save courses in localStorage
  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses))
  }, [courses])

  function resetForm() {
    setName('')
    setEmail('')
    setPhone('')
    setCourse('')
    setEditingId(null)
  }

  // Register or update student using backend API
  async function handleSubmit(e) {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !phone.trim() || !course) {
      alert('Please fill all fields')
      return
    }

    if (name.trim().length < 3) {
      alert('Name must contain at least 3 characters')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      alert('Please enter a valid email address')
      return
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      alert('Phone number must be exactly 10 digits')
      return
    }

    const studentData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      course
    }

    try {
      if (editingId !== null) {
        await api.put(`/students/${editingId}`, studentData)
        alert('Student updated successfully!')
      } else {
        await api.post('/students', studentData)
        alert('Student registered successfully!')
      }

      await loadStudents()
      resetForm()
      setActivePage('students')

    } catch (error) {
      console.error('Error saving student:', error)
      alert(
        error.response?.data?.message ||
        'Something went wrong. Please check your backend server.'
      )
    }
  }

  function editStudent(student) {
    setName(student.name)
    setEmail(student.email)
    setPhone(student.phone)
    setCourse(student.course)
    setEditingId(student.id)
    setActivePage('add')
  }

  // Delete student using backend API
  async function deleteStudent(id) {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await api.delete(`/students/${id}`)
        await loadStudents()

        if (editingId === id) {
          resetForm()
        }

        alert('Student deleted successfully!')

      } catch (error) {
        console.error('Error deleting student:', error)
        alert(
          error.response?.data?.message ||
          'Unable to delete student.'
        )
      }
    }
  }

  const filteredStudents = students.filter(student =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const recentStudents = students.slice(0, 5)

  return (
    <div className="dashboard">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Header />

        {activePage === 'dashboard' && (
          <>
            <section className="stats">
              <StatCard
                title="Total Students"
                value={students.length}
                description="Registered students"
                color="blue"
              />

              <StatCard
                title="Courses"
                value={courses.length}
                description="Available courses"
                color="purple"
              />

              <StatCard
                title="New Registrations"
                value={students.length}
                description="Total entries added"
                color="green"
              />
            </section>

            <section className="content-grid">
              <StudentForm
                name={name}
                setName={setName}
                email={email}
                setEmail={setEmail}
                phone={phone}
                setPhone={setPhone}
                course={course}
                setCourse={setCourse}
                courses={courses}
                editingId={editingId}
                handleSubmit={handleSubmit}
                cancelEdit={resetForm}
              />

              <StudentList
                students={students}
                filteredStudents={filteredStudents}
                search={search}
                setSearch={setSearch}
                editStudent={editStudent}
                deleteStudent={deleteStudent}
              />
            </section>

            <section className="panel recent-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">LATEST ACTIVITY</p>
                  <h2>Recent Registrations</h2>
                </div>

                <span className="record-count">
                  Latest 5
                </span>
              </div>

              {recentStudents.length === 0 ? (
                <div className="empty-state">
                  <h3>No registrations yet</h3>
                  <p>Newly registered students will appear here.</p>
                </div>
              ) : (
                recentStudents.map(student => (
                  <div className="student-row" key={student.id}>
                    <div className="student-avatar">
                      {student.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="student-info">
                      <strong>{student.name}</strong>
                      <p>{student.email}</p>
                      <small>{student.course}</small>
                    </div>

                    <span className="record-count">
                      Registered
                    </span>
                  </div>
                ))
              )}
            </section>
          </>
        )}

        {activePage === 'students' && (
          <StudentList
            students={students}
            filteredStudents={filteredStudents}
            search={search}
            setSearch={setSearch}
            editStudent={editStudent}
            deleteStudent={deleteStudent}
          />
        )}

        {activePage === 'add' && (
          <StudentForm
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            phone={phone}
            setPhone={setPhone}
            course={course}
            setCourse={setCourse}
            courses={courses}
            editingId={editingId}
            handleSubmit={handleSubmit}
            cancelEdit={resetForm}
          />
        )}

        {activePage === 'courses' && (
          <Courses
            courses={courses}
            setCourses={setCourses}
          />
        )}

        {activePage === 'admin' && (
          <Admin />
        )}
      </main>
    </div>
  )
}

export default App
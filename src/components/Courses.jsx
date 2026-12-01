import { useState } from 'react'

function Courses({ courses, setCourses }) {
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [duration, setDuration] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')

  function resetForm() {
    setName('')
    setCode('')
    setDuration('')
    setEditingId(null)
  }

  function handleSubmit(e) {
    e.preventDefault()

    const courseData = {
      name: name.trim(),
      code: code.trim().toUpperCase(),
      duration
    }

    if (!courseData.name || !courseData.code || !duration) {
      alert('Please fill all fields')
      return
    }

    const duplicate = courses.some(course =>
      course.code.toLowerCase() === courseData.code.toLowerCase() &&
      course.id !== editingId
    )

    if (duplicate) {
      alert('This course code already exists')
      return
    }

    if (editingId !== null) {
      setCourses(prev =>
        prev.map(course =>
          course.id === editingId
            ? { ...course, ...courseData }
            : course
        )
      )
    } else {
      setCourses(prev => [
        ...prev,
        { id: Date.now(), ...courseData }
      ])
    }

    resetForm()
  }

  function editCourse(course) {
    setName(course.name)
    setCode(course.code)
    setDuration(course.duration)
    setEditingId(course.id)
  }

  function deleteCourse(id) {
    if (window.confirm('Are you sure you want to delete this course?')) {
      setCourses(prev => prev.filter(course => course.id !== id))
    }
  }

  const filteredCourses = courses.filter(course =>
    `${course.name} ${course.code}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="courses-page">
      <div className="panel">
        <p className="eyebrow">COURSE MANAGEMENT</p>
        <h2>{editingId !== null ? 'Edit Course' : 'Add New Course'}</h2>

        <form onSubmit={handleSubmit}>
          <label>Course Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter course name"
            required
          />

          <label>Course Code</label>
          <input
            value={code}
            onChange={e => setCode(e.target.value)}
            placeholder="Example: BCA"
            required
          />

          <label>Course Duration</label>
          <select
            value={duration}
            onChange={e => setDuration(e.target.value)}
            required
          >
            <option value="">Select duration</option>
            <option value="1 Year">1 Year</option>
            <option value="2 Years">2 Years</option>
            <option value="3 Years">3 Years</option>
            <option value="4 Years">4 Years</option>
          </select>

          <button className="primary-btn" type="submit">
            {editingId !== null ? 'Update Course' : 'Add Course'}
          </button>

          {editingId !== null && (
            <button className="cancel-btn" type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">COURSE DIRECTORY</p>
            <h2>All Courses</h2>
          </div>
          <span className="record-count">{courses.length} Total</span>
        </div>

        <input
          className="search-input"
          type="search"
          placeholder="Search courses..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {filteredCourses.length === 0 ? (
          <div className="empty-state">
            <h3>No courses found</h3>
            <p>Add a course or try another search.</p>
          </div>
        ) : (
          filteredCourses.map(course => (
            <div className="student-row" key={course.id}>
              <div className="student-avatar">
                {course.code.charAt(0)}
              </div>

              <div className="student-info">
                <strong>{course.name}</strong>
                <p>Course Code: {course.code}</p>
                <small>Duration: {course.duration}</small>
              </div>

              <div className="row-actions">
                <button type="button" className="edit-btn" onClick={() => editCourse(course)}>
                  Edit
                </button>

                <button type="button" className="delete-btn" onClick={() => deleteCourse(course.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Courses
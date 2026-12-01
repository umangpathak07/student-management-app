function StudentList({
  students,
  filteredStudents,
  search,
  setSearch,
  editStudent,
  deleteStudent
}) {
  return (
    <div className="panel students-panel">

      <div className="panel-heading">
        <div>
          <p className="eyebrow">DIRECTORY</p>
          <h2>Student Records</h2>
        </div>

        <span className="record-count">
          {students.length} Total
        </span>
      </div>

      <input
        className="search-input"
        type="search"
        placeholder="Search name, email or course..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredStudents.length === 0 ? (

        <div className="empty-state">
          <div className="empty-icon">♙</div>
          <h3>No students found</h3>
          <p>Add a student to see their details here.</p>
        </div>

      ) : (

        filteredStudents.map(student => (

          <div className="student-row" key={student.id}>

            <div className="student-avatar">
              {student.name.charAt(0).toUpperCase()}
            </div>

            <div className="student-info">
              <strong>{student.name}</strong>
              <p>{student.email}</p>
              <small>
                {student.phone} · {student.course}
              </small>
            </div>

            <div className="row-actions">

              <button
                type="button"
                className="edit-btn"
                onClick={() => editStudent(student)}
              >
                Edit
              </button>

              <button
                type="button"
                className="delete-btn"
                onClick={() => deleteStudent(student.id)}
              >
                Delete
              </button>

            </div>
          </div>
        ))
      )}

    </div>
  )
}

export default StudentList
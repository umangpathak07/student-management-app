function StudentForm({
  name,
  setName,
  email,
  setEmail,
  phone,
  setPhone,
  course,
  setCourse,
  courses,
  editingId,
  handleSubmit,
  cancelEdit
}) {
  return (
    <div className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">STUDENT MANAGEMENT</p>
          <h2>
            {editingId !== null ? 'Edit Student' : 'Add New Student'}
          </h2>
        </div>
        <span className="plus-icon">＋</span>
      </div>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter student name"
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="student@example.com"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="Enter 10 digit phone number"
          required
        />

        <label>Select Course</label>
        <select
          value={course}
          onChange={e => setCourse(e.target.value)}
          required
        >
          <option value="">Choose a course</option>
          {courses.map(item => (
            <option key={item.id} value={item.code}>
              {item.code} - {item.name}
            </option>
          ))}
        </select>

        <button className="primary-btn" type="submit">
          {editingId !== null ? 'Update Student →' : 'Register Student →'}
        </button>

        {editingId !== null && (
          <button
            className="cancel-btn"
            type="button"
            onClick={cancelEdit}
          >
            Cancel Editing
          </button>
        )}
      </form>
    </div>
  )
}

export default StudentForm
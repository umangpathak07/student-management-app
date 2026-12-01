function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">

      <h2 className="brand">
        EduManage<span>.</span>
      </h2>

      <p className="menu-label">MAIN MENU</p>

      <button
        className={`menu-item ${activePage === 'dashboard' ? 'active' : ''}`}
        onClick={() => setActivePage('dashboard')}
      >
        ▦ Dashboard
      </button>

      <button
        className={`menu-item ${activePage === 'students' ? 'active' : ''}`}
        onClick={() => setActivePage('students')}
      >
        ♙ Students
      </button>

      <button
        className={`menu-item ${activePage === 'add' ? 'active' : ''}`}
        onClick={() => setActivePage('add')}
      >
        ＋ Add Student
      </button>

      <p className="menu-label">MANAGEMENT</p>

      <button
        className={`menu-item ${activePage === 'courses' ? 'active' : ''}`}
        onClick={() => setActivePage('courses')}
      >
        ▤ Courses
      </button>

      <button
        className={`menu-item ${activePage === 'admin' ? 'active' : ''}`}
        onClick={() => setActivePage('admin')}
      >
        ⚙ Admin Profile
      </button>

      <div className="sidebar-bottom">
        Student Management System
      </div>

    </aside>
  )
}

export default Sidebar
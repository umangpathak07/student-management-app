function Header() {
  return (
    <div className="topbar">
      <div>
        <p className="welcome">WELCOME BACK</p>
        <h1>Dashboard Overview</h1>
      </div>

      <div className="admin-profile">
        <div className="avatar">A</div>
        <div>
          <strong>Admin</strong>
          <small>Administrator</small>
        </div>
      </div>
    </div>
  )
}

export default Header
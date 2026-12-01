import { useState } from 'react'

function Admin() {
  const defaultProfile = {
    name: 'Admin',
    email: 'admin@edumanage.com',
    phone: '9876543210'
  }

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('adminProfile')) || defaultProfile
    } catch {
      return defaultProfile
    }
  })

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(profile.name)
  const [email, setEmail] = useState(profile.email)
  const [phone, setPhone] = useState(profile.phone)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [message, setMessage] = useState('')

  function saveProfile(e) {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !phone.trim()) {
      alert('Please fill all fields')
      return
    }

    const updatedProfile = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim()
    }

    setProfile(updatedProfile)
    localStorage.setItem('adminProfile', JSON.stringify(updatedProfile))
    setEditing(false)
    setMessage('Profile updated successfully!')
  }

  function cancelEdit() {
    setName(profile.name)
    setEmail(profile.email)
    setPhone(profile.phone)
    setEditing(false)
  }

  function changePassword(e) {
    e.preventDefault()

    const savedPassword = localStorage.getItem('adminPassword') || 'admin123'

    if (currentPassword !== savedPassword) {
      alert('Current password is incorrect')
      return
    }

    if (newPassword.length < 8) {
      alert('New password must be at least 8 characters')
      return
    }

    if (newPassword !== confirmPassword) {
      alert('New passwords do not match')
      return
    }

    localStorage.setItem('adminPassword', newPassword)

    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setMessage('Password changed successfully!')
  }

  function logout() {
    if (window.confirm('Are you sure you want to logout?')) {
      alert('You have been logged out from this demo profile.')
    }
  }

  return (
    <div className="admin-page">

      <div className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">ACCOUNT SETTINGS</p>
            <h2>Admin Profile</h2>
          </div>
          <span className="plus-icon">⚙</span>
        </div>

        {message && (
          <p style={{ color: 'green', marginBottom: '15px' }}>
            {message}
          </p>
        )}

        <div className="admin-profile-details">
          <div className="student-avatar">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <h3>{profile.name}</h3>
          <p>System Administrator</p>
        </div>

        <form onSubmit={saveProfile}>
          <label>Full Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            disabled={!editing}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            disabled={!editing}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            disabled={!editing}
            required
          />

          {editing ? (
            <>
              <button className="primary-btn" type="submit">
                Save Profile
              </button>

              <button
                className="cancel-btn"
                type="button"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              className="primary-btn"
              type="button"
              onClick={() => {
                setMessage('')
                setEditing(true)
              }}
            >
              Edit Profile
            </button>
          )}
        </form>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">SECURITY</p>
            <h2>Change Password</h2>
          </div>
          <span className="plus-icon">🔒</span>
        </div>

        <p>Default demo password: admin123</p>

        <form onSubmit={changePassword}>
          <label>Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={e => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            required
          />

          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            required
          />

          <label>Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            required
          />

          <button className="primary-btn" type="submit">
            Update Password
          </button>
        </form>
      </div>

      <div className="panel">
        <h2>Account Actions</h2>
        <p>Sign out of the admin demo session.</p>

        <button
          className="delete-btn"
          type="button"
          onClick={logout}
        >
          Logout
        </button>
      </div>

    </div>
  )
}

export default Admin
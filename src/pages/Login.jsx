import React from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [error, setError] = React.useState('')

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log('Form submitted:', { username, password })
    setError('') // Clear previous errors
    
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password')
      return
    }
    
    console.log('Calling login function...')
    const res = login(username.trim(), password)
    console.log('Login result:', res)
    
    if (res.ok) {
      console.log('Login successful, navigating to dashboard...')
      navigate('/dashboard')
    } else {
      console.log('Login failed:', res.error)
      setError(res.error || 'Login failed')
    }
  }

  return (
    <div className="container">
      <div className="auth-card">
        <h2>Admin Login</h2>
        <p className="muted">Enter any username and password to continue</p>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit} className="form">
          <label>Username</label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} required />
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className="btn btn-primary w-100" type="submit">Login</button>
        </form>
      </div>
    </div>
  )
}



import React from 'react'

// Simple in-code admin credentials (change as needed)
const ADMIN_USERNAME = 'admin'
const ADMIN_PASSWORD = 'password'

const AuthContext = React.createContext({
  isAuthenticated: false,
  login: (username, password) => {},
  logout: () => {}
})

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = React.useState(() => {
    return localStorage.getItem('admin_auth') === 'true'
  })

  function login(username, password) {
    // Very simple demo auth - accept any non-empty credentials for now
    console.log('Login attempt:', { username, password })
    if (username && password && username.trim() !== '' && password.trim() !== '') {
      localStorage.setItem('admin_auth', 'true')
      setIsAuthenticated(true)
      console.log('Login successful')
      return { ok: true }
    }
    console.log('Login failed - empty credentials')
    return { ok: false, error: 'Please enter both username and password' }
  }

  function logout() {
    localStorage.removeItem('admin_auth')
    setIsAuthenticated(false)
  }

  const value = React.useMemo(() => ({ isAuthenticated, login, logout }), [isAuthenticated])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return React.useContext(AuthContext)
}



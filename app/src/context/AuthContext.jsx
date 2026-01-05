// app/src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'
import jwtDecode from 'jwt-decode'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load user info from JWT token stored in localStorage
  const loadUserFromToken = () => {
    const token = localStorage.getItem('accessToken')
    if (!token) return null

    try {
      const decoded = jwtDecode(token)
      return {
        id: decoded.id,
        role: decoded.role
      }
    } catch {
      return null
    }
  }

  useEffect(() => {
    const u = loadUserFromToken()
    setUser(u)
    setLoading(false)
  }, [])

  // Login function
  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })

    // If user must set password first, return that info
    if (res.data.mustSetPassword) {
      return res.data
    }

    // Save access token to localStorage
    localStorage.setItem('accessToken', res.data.accessToken)

    // Update context user
    const u = {
      id: res.data.user.id,
      role: res.data.user.role
    }
    setUser(u)

    // Return full data so Login.jsx can handle redirection
    return res.data
  }

  // Logout function
  const logout = () => {
    localStorage.removeItem('accessToken')
    setUser(null)
    window.location.href = '/login'
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth context
export const useAuth = () => useContext(AuthContext)

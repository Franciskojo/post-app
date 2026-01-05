import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RoleRoute({ roles = [], children }) {
  const { user, loading } = useAuth()

  // While checking user state
  if (loading) return <p>Loading...</p>

  // If no user or role not allowed, redirect to login
  if (!user || !roles.includes(user.role)) return <Navigate to="/login" replace />

  // Otherwise, render the children (protected page)
  return children
}

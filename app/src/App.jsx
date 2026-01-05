import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import RoleRoute from './components/RoleRoute'
import Login from './pages/Login'
import AdminDashboard from './pages/admin/AdminDashboard'
import MyPosts from './pages/user/MyPosts'
import CreatePost from './pages/user/CreatePost'
import SetPassword from './pages/SetPassword'


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/set-password" element={<SetPassword />} />

          <Route
            path="/admin"
            element={
              <RoleRoute roles={['ADMIN']}>
                <AdminDashboard />
              </RoleRoute>
            }
          />

          <Route
            path="/myposts"
            element={
              <RoleRoute roles={['USER']}>
                <MyPosts />
              </RoleRoute>
            }
          />

          <Route
            path="/create"
            element={
              <RoleRoute roles={['USER']}>
                <CreatePost />
              </RoleRoute>
            }
          />

          {/* Redirect root to /myposts */}
          <Route path="/" element={<Navigate to="/myposts" replace />} />
          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
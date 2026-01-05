import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api',
  withCredentials: true, // required for refresh token cookie
})

// Attach access token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle token refresh (sliding JWT)
api.interceptors.response.use(
  (response) => {
    // If backend sends new token on this request, store it
    const newToken = response.headers['x-access-token']
    if (newToken) {
      localStorage.setItem('accessToken', newToken)
    }
    return response
  },
  async (error) => {
    const originalRequest = error.config

    // Only retry once
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        // Call refresh endpoint
        const res = await api.post('/auth/refresh')
        if (res.data.accessToken) {
          localStorage.setItem('accessToken', res.data.accessToken)
          originalRequest.headers.Authorization =
            `Bearer ${res.data.accessToken}`
          return api(originalRequest)
        }
      } catch (err) {
        // Refresh failed: force logout
        localStorage.removeItem('accessToken')
        window.location.href = '/login'
      }
    }

    return Promise.reject(error)
  }
)

/** --- AUTH --- **/
export const login = (email, password) => api.post('/auth/login', { email, password })
export const setPassword = (userId, password) => api.post('/auth/set-password', { userId, password })

/** --- ADMIN --- **/
// Users
export const fetchUsers = () => api.get('/admin/users')
export const createUser = (data) => api.post('/admin/users', data)
// Posts
export const fetchPosts = (page = 1, limit = 5) => api.get('/admin/posts', { params: { page, limit } })
export const approvePost = (id) => api.patch(`/admin/posts/${id}/approve`)
export const rejectPost = (id, reason) => api.patch(`/admin/posts/${id}/reject`, { reason })

/** --- USER --- **/
// Posts
export const fetchMyPosts = (page = 1, limit = 5) => api.get('/posts', { params: { page, limit } })
export const createPost = (data) => api.post('/posts', data)

export default api

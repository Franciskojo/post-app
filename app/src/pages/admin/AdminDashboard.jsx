import { useEffect, useState } from 'react'
import api from '../../services/api'
import Container from '../../components/Container'

const statusColor = {
  PENDING: '#f59e0b',
  APPROVED: '#16a34a',
  REJECTED: '#dc2626'
}

export default function AdminDashboard() {
  /* ---------------- USERS ---------------- */
  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(false)

  const [email, setEmail] = useState('')
  const [role, setRole] = useState('USER')
  const [createError, setCreateError] = useState('')
  const [creating, setCreating] = useState(false)

  /* ---------------- POSTS ---------------- */
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [postsLoading, setPostsLoading] = useState(false)

  /* ---------------- FETCH USERS ---------------- */
  const fetchUsers = async () => {
    setUsersLoading(true)
    try {
      const res = await api.get('/admin/users')
      setUsers(res.data)
    } catch (err) {
      console.error('Failed to fetch users', err)
    } finally {
      setUsersLoading(false)
    }
  }

  /* ---------------- CREATE USER ---------------- */
  const createUser = async (e) => {
    e.preventDefault()
    setCreateError('')
    setCreating(true)

    try {
      await api.post('/admin/users', { email, role })
      setEmail('')
      setRole('USER')
      fetchUsers()
    } catch (err) {
      setCreateError('Failed to create user')
    } finally {
      setCreating(false)
    }
  }

  /* ---------------- POSTS ---------------- */
  const fetchPosts = async () => {
    setPostsLoading(true)
    try {
      const res = await api.get('/admin/posts', {
        params: { page, limit: 5 }
      })
      setPosts(res.data.items)
      setTotalPages(res.data.totalPages)
    } catch (err) {
      console.error('Failed to fetch posts', err)
    } finally {
      setPostsLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    fetchPosts()
  }, [page])

  const approve = async (id) => {
    await api.patch(`/admin/posts/${id}/approve`)
    fetchPosts()
  }

  const reject = async (id) => {
    const reason = prompt('Enter rejection reason')
    if (!reason) return
    await api.patch(`/admin/posts/${id}/reject`, { reason })
    fetchPosts()
  }

  return (
    <Container>
      <h2>Admin Dashboard</h2>

      {/* ================= CREATE USER ================= */}
      <section style={{ marginBottom: 40 }}>
        <h3>Create User</h3>

        {createError && <p style={{ color: 'red' }}>{createError}</p>}

        <form onSubmit={createUser} style={{ display: 'flex', gap: 10 }}>
          <input
            type="email"
            placeholder="User email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>

          <button disabled={creating}>
            {creating ? 'Creating...' : 'Create'}
          </button>
        </form>
      </section>

      {/* ================= USERS ================= */}
      <section style={{ marginBottom: 40 }}>
        <h3>Users</h3>

        {usersLoading && <p>Loading users...</p>}
        {!usersLoading && users.length === 0 && <p>No users found.</p>}

        {users.length > 0 && (
          <table width="100%" border="1" cellPadding="8">
            <thead>
              <tr>
                <th>Email</th>
                <th>Role</th>
                <th>Password Set?</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>{u.mustSetPassword ? '❌ No' : '✅ Yes'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* ================= POSTS ================= */}
      <section>
        <h3>Posts Moderation</h3>

        {postsLoading && <p>Loading posts...</p>}
        {!postsLoading && posts.length === 0 && <p>No posts to display.</p>}

        {posts.map(p => (
          <div
            key={p.id}
            style={{
              border: '1px solid #e5e7eb',
              borderRadius: 4,
              padding: 16,
              marginBottom: 12
            }}
          >
            <h4>{p.title}</h4>
            <p>{p.content}</p>

            <p>
              Author: <strong>{p.author?.email}</strong>
            </p>

            <p>
              Status:{' '}
              <strong style={{ color: statusColor[p.status] }}>
                {p.status}
              </strong>
            </p>

            {p.reason && (
              <p>
                Reason: <strong>{p.reason}</strong>
              </p>
            )}

            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button onClick={() => approve(p.id)}>Approve</button>
              <button onClick={() => reject(p.id)}>Reject</button>
            </div>
          </div>
        ))}

        {/* Pagination */}
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>
            Prev
          </button>

          <span>
            Page {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
          >
            Next
          </button>
        </div>
      </section>
    </Container>
  )
}

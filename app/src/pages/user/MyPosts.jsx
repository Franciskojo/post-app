import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'
import Container from '../../components/Container'

export default function MyPosts() {
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const statusColor = {
    PENDING: '#f59e0b',
    APPROVED: '#16a34a',
    REJECTED: '#dc2626'
  }

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const res = await api.get('/posts/me', {
        params: { page, limit: 5 } // user posts only
      })
      setPosts(res.data.data)
      setTotalPages(res.data.meta.totalPages)
    } catch (err) {
      console.error('Failed to fetch posts', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [page])

  return (
    <Container>
      <h2>My Posts</h2>

      <button
        className="primary"
        style={{ marginBottom: 20 }}
        onClick={() => navigate('/create')}
      >
        Create Post
      </button>

      {loading && <p>Loading...</p>}
      {posts.length === 0 && !loading && <p>No posts to display.</p>}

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
        </div>
      ))}

      {/* Pagination */}
      <div style={{ display: 'flex', gap: 10, marginTop: 20, alignItems: 'center' }}>
        <button
          className="secondary"
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
        >
          Prev
        </button>

        <span>
          Page {page} / {totalPages}
        </span>

        <button
          className="secondary"
          disabled={page === totalPages}
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </button>
      </div>
    </Container>
  )
}

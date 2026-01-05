import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'
import Container from '../../components/Container'

export default function CreatePost() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!title.trim() || !content.trim()) {
      setError('Both title and content are required.')
      setLoading(false)
      return
    }

    try {
      await api.post('/posts', { title, content })
      navigate('/myposts') // redirect to MyPosts after success
    } catch (err) {
      console.error('Failed to create post:', err)
      setError('Failed to create post. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container>
      <h2>Create New Post</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          id="content"
          name="content"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          required
          style={{ resize: 'vertical', padding: 8 }}
        />

        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Post'}
        </button>
      </form>
    </Container>
  )
}

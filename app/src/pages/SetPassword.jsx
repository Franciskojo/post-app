import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import api from '../services/api'
import Container from '../components/Container'

export default function SetPassword() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [params] = useSearchParams()
  const navigate = useNavigate()

  const userId = params.get('userId')

  const submit = async (e) => {
    e.preventDefault()
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    try {
      await api.post('/auth/set-password', {
        userId,
        password
      })
      navigate('/login')
    } catch {
      setError('Failed to set password')
    }
  }

  return (
    <Container>
      <h2>Set Your Password</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={submit}>
        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button>Set Password</button>
      </form>
    </Container>
  )
}

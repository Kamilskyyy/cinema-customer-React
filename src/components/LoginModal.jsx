import { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import './LoginModal.css'
import { useNavigate, useLocation } from 'react-router-dom'

export default function LoginModal({ onClose }) {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [haslo, setHaslo] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

 

  function goToRegister() {
  onClose()
  navigate('/rejestracja')
 }

  async function handleSubmit(e) {
  e.preventDefault()
  setError(null)
  setLoading(true)

  try {
    await login(email, haslo)
    onClose()

    if (location.pathname === '/rejestracja') {
      navigate('/')
    }

  } catch (err) {
    setError('Błędny email lub hasło')
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <header className="modal-header">
          <h2>Zaloguj</h2>
          <button onClick={onClose}>✕</button>
        </header>

        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              placeholder="mail@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Hasło
            <input
              type="password"
              value={haslo}
              onChange={e => setHaslo(e.target.value)}
              required
            />
          </label>

          {error && <div className="error">{error}</div>}

          <a
            className="register"
            onClick={goToRegister}
            style={{ cursor: 'pointer' }}
          >
            Załóż konto
          </a>

          <footer className="modal-footer">
            <button type="button" onClick={onClose}>
              Anuluj
            </button>
            <button type="submit" disabled={loading}>
              Zaloguj
            </button>
          </footer>
        </form>
      </div>
    </div>
  )
}

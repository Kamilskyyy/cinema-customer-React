import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register } from '../api/auth'
import './RegisterForm.css'

export default function RegisterForm() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    imie: '',
    nazwisko: '',
    email: '',
    haslo: ''
  })

  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)

    try {
      await register(form)
      setSuccess(true)

      // po 1.5s przekierowanie (np. na stronę główną albo logowanie)
      setTimeout(() => {
        navigate('/')
      }, 1500)
    } catch {
      setError('Nie udało się zarejestrować użytkownika')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="register-form">
      <label>Imię</label>
      <input
        name="imie"
        placeholder="Imię"
        value={form.imie}
        onChange={handleChange}
        required
      />

      <label>Nazwisko</label>
      <input
        name="nazwisko"
        placeholder="Nazwisko"
        value={form.nazwisko}
        onChange={handleChange}
        required
      />

      <label>Email</label>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <label>Hasło</label>
      <input
        type="password"
        name="haslo"
        placeholder="Hasło"
        value={form.haslo}
        onChange={handleChange}
        required
      />
      <small className="password-hint">Minimum 8 znaków</small>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">Konto utworzone 🎉</p>}

      <button type="submit">Załóż konto</button>
    </form>
  )
}

import { NavLink } from 'react-router-dom'
import { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import LoginModal from './LoginModal'
import './Header.css'

export default function Header() {
  const { user, logout } = useContext(AuthContext)
  const [showLogin, setShowLogin] = useState(false)

  return (
    <header className="header">
      <div className="logo">ABSOLUTE CINEMA</div>

      <nav className="nav">
        <NavLink to="/" end className="nav-link">
          Repertuar
        </NavLink>
        <NavLink to="/oferta-baru" className="nav-link">
          Oferta baru
        </NavLink>
        <NavLink to="/bilety" className="nav-link">
          Twoje Bilety
        </NavLink>
      </nav>

      <div className="user">
        {user ? (
          <>
            <span className="username">
            Witaj 😀 {user.imie} {user.nazwisko} 
            </span>
            <button className="logout-btn" onClick={logout}>
              Wyloguj 🚪
            </button>
          </>
        ) : (
          <button className="login-btn" onClick={() => setShowLogin(true)}>
            👤 Zaloguj
          </button>
        )}
      </div>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </header>
  )
}

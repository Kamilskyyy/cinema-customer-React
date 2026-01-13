import { createContext, useEffect, useState } from 'react'
import { login as loginApi, getProfile } from '../api/auth'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  async function login(email, haslo) {
    const token = await loginApi(email, haslo)
    localStorage.setItem('token', token)

    const profile = await getProfile()
    setUser(profile)
  }

  function logout() {
    localStorage.removeItem('token')
    setUser(null)
  }

  useEffect(() => {
    async function init() {
      const token = localStorage.getItem('token')
      if (!token) {
        setLoading(false)
        return
      }

      try {
        const profile = await getProfile()
        setUser(profile)
      } catch {
        logout()
      } finally {
        setLoading(false)
      }
    }

    init()
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

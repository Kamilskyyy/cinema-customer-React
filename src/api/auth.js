import { http } from './http'

export function login(email, haslo) {
  return http('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, haslo })
  })
}

export function getProfile() {
  return http('/auth/loggedInProfile')
}

export function register({ imie, nazwisko, email, haslo }) {
  const params = new URLSearchParams({
    imie,
    nazwisko,
    email,
    haslo
  })

  return fetch(`http://localhost:8080/auth/register?${params.toString()}`, {
    method: 'POST'
  }).then(res => {
    if (!res.ok) {
      throw new Error('Błąd rejestracji')
    }
  })
}

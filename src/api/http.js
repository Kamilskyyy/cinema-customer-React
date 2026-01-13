const API_URL = 'http://localhost:8080'

export async function http(url, options = {}) {
  const token = localStorage.getItem('token')

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers
  })

  if (res.status === 403) {
   localStorage.removeItem('token')
   window.location.href = '/'
   return
  }

  if (!res.ok) {
   const text = await res.text()
   throw new Error(text || res.status)
  }

  // login zwraca STRING (JWT), inne endpointy JSON
  const contentType = res.headers.get('content-type')
  if (contentType && contentType.includes('application/json')) {
    return res.json()
  }

  return res.text()
}

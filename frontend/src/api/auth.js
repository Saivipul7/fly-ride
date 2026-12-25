const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api'

async function request(path, options) {
  const response = await fetch(`${apiUrl}${path}`, options)
  const body = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(body?.error?.message ?? 'Request failed')
  }

  return body
}

export function registerAccount(details) {
  return request('/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(details),
  })
}

export function loginAccount(details) {
  return request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(details),
  })
}

export function logoutAccount(token) {
  return request('/auth/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  })
}

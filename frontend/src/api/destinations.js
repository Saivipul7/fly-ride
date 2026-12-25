const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api'

export async function fetchDestinations(token) {
  const response = await fetch(`${apiUrl}/destinations`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.error?.message ?? 'Unable to load destinations')
  }

  const body = await response.json()
  return body
}

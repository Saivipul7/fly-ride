import { useState } from 'react'

import './App.css'
import { logoutAccount } from './api/auth.js'
import AuthPanel from './components/AuthPanel.jsx'
import DestinationList from './components/DestinationList.jsx'

function App() {
  const [session, setSession] = useState(() => {
    try {
      const stored = localStorage.getItem('flyRideSession')
      return stored ? JSON.parse(stored) : null
    } catch {
      localStorage.removeItem('flyRideSession')
      return null
    }
  })

  function authenticate(body) {
    const nextSession = { token: body.token, user: body.user }
    localStorage.setItem('flyRideSession', JSON.stringify(nextSession))
    setSession(nextSession)
  }

  async function logout() {
    try {
      await logoutAccount(session.token)
    } finally {
      localStorage.removeItem('flyRideSession')
      setSession(null)
    }
  }

  if (!session) {
    return (
      <main>
        <AuthPanel onAuthenticated={authenticate} />
      </main>
    )
  }

  return (
    <main>
      <header className="app-header">
        <p>Signed in as {session.user.name}</p>
        <button type="button" onClick={logout}>
          Logout
        </button>
      </header>
      <DestinationList token={session.token} />
    </main>
  )
}

export default App

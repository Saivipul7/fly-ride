import { useState } from 'react'

import { loginAccount, registerAccount } from '../api/auth.js'

function AuthPanel({ onAuthenticated }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'passenger',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const body =
        mode === 'register'
          ? await registerAccount(form)
          : await loginAccount({
              email: form.email,
              password: form.password,
            })

      onAuthenticated(body)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-panel">
      <div>
        <p className="eyebrow">Fly Ride</p>
        <h1>{mode === 'login' ? 'Welcome back' : 'Create an account'}</h1>
        <p>Sign in to explore airport destinations and book shared rides.</p>
      </div>

      <form onSubmit={submit}>
        <div className="auth-tabs" aria-label="Authentication mode">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => setMode('register')}
          >
            Register
          </button>
        </div>

        {mode === 'register' && (
          <>
            <label>
              Name
              <input
                name="name"
                value={form.name}
                onChange={updateField}
                required
              />
            </label>
            <label>
              Phone
              <input
                name="phone"
                value={form.phone}
                onChange={updateField}
                required
              />
            </label>
            <label>
              Role
              <select name="role" value={form.role} onChange={updateField}>
                <option value="passenger">Passenger</option>
                <option value="driver">Driver</option>
              </select>
            </label>
          </>
        )}

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={updateField}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={updateField}
            minLength={8}
            required
          />
        </label>

        {error && <p className="auth-error">{error}</p>}
        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
        </button>
      </form>
    </section>
  )
}

export default AuthPanel

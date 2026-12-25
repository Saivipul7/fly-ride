import { useEffect, useState } from 'react'

import { fetchDestinations } from '../api/destinations.js'

function DestinationList({ token }) {
  const [destinations, setDestinations] = useState([])
  const [airport, setAirport] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    fetchDestinations(token)
      .then((body) => {
        if (ignore) return
        setDestinations(body.data)
        setAirport(body.airport)
        setStatus('success')
      })
      .catch((requestError) => {
        if (ignore) return
        setError(requestError.message)
        setStatus('error')
      })

    return () => {
      ignore = true
    }
  }, [token])

  if (status === 'loading') {
    return <p className="state-message">Loading destinations...</p>
  }

  if (status === 'error') {
    return <p className="state-message error">{error}</p>
  }

  if (destinations.length === 0) {
    return <p className="state-message">No destinations are available.</p>
  }

  return (
    <section className="destination-section" aria-labelledby="destinations-title">
      <div className="section-heading">
        <p className="eyebrow">Airport destinations</p>
        <h1 id="destinations-title">Where are you heading?</h1>
        {airport && (
          <p>
            Distances are calculated from {airport.name} using coordinates.
          </p>
        )}
      </div>

      <div className="destination-grid">
        {destinations.map((destination) => (
          <article className="destination-card" key={destination._id}>
            <h2>{destination.name}</h2>
            <p className="distance">
              {destination.airportDistanceKm.toFixed(1)} km from airport
            </p>
            <p className="coordinates">
              {destination.lat.toFixed(4)}, {destination.lng.toFixed(4)}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DestinationList

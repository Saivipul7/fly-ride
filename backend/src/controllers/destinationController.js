import { airportLocation } from '../config/airport.js'
import Destination from '../models/Destination.js'
import { haversineDistance } from '../utils/haversine.js'

export async function getDestinations(_request, response, next) {
  try {
    const destinations = await Destination.find()
      .select('name lat lng')
      .sort({ name: 1 })
      .lean()

    response.json({
      success: true,
      airport: airportLocation,
      data: destinations.map((destination) => ({
        ...destination,
        airportDistanceKm: Number(
          haversineDistance(airportLocation, destination).toFixed(2),
        ),
      })),
    })
  } catch (error) {
    next(error)
  }
}

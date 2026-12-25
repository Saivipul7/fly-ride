import { createRideRequest } from '../services/rideBookingService.js'

export async function bookRide(request, response, next) {
  try {
    const rideRequest = await createRideRequest(request.user.id, request.body)

    response.status(201).json({
      success: true,
      data: rideRequest,
    })
  } catch (error) {
    next(error)
  }
}

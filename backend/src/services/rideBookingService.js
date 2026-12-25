import mongoose from 'mongoose'

import Destination from '../models/Destination.js'
import RideRequest from '../models/RideRequest.js'
import { AppError } from '../utils/AppError.js'

function normalizeFlightNumber(value) {
  return value.replace(/\s+/g, '').toUpperCase()
}

function parseFlightDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new AppError('Flight date must use YYYY-MM-DD format', 400)
  }

  const date = new Date(`${value}T00:00:00.000Z`)
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new AppError('Flight date is invalid', 400)
  }

  const today = new Date().toISOString().slice(0, 10)
  if (value < today) {
    throw new AppError('Flight date cannot be in the past', 400)
  }

  return date
}

export async function createRideRequest(userId, booking) {
  const { flightNo, flightDate, destinationId, seats } = booking

  if (typeof flightNo !== 'string' || !flightNo.trim()) {
    throw new AppError('Flight number is required', 400)
  }

  const normalizedFlightNo = normalizeFlightNumber(flightNo)
  if (!/^[A-Z0-9]{2,10}$/.test(normalizedFlightNo)) {
    throw new AppError('Flight number is invalid', 400)
  }

  const normalizedFlightDate = parseFlightDate(flightDate)

  if (
    typeof destinationId !== 'string' ||
    !mongoose.isValidObjectId(destinationId)
  ) {
    throw new AppError('Destination is invalid', 400)
  }

  if (!Number.isInteger(seats) || seats < 1 || seats > 4) {
    throw new AppError('Seats must be a whole number between 1 and 4', 400)
  }

  const destination = await Destination.findById(destinationId).select('_id')
  if (!destination) {
    throw new AppError('Destination not found', 404)
  }

  const existingRequest = await RideRequest.findOne({
    userId,
    flightNo: normalizedFlightNo,
    flightDate: normalizedFlightDate,
    status: { $in: ['pending', 'matched'] },
  })

  if (existingRequest) {
    throw new AppError(
      'An active booking already exists for this flight and date',
      409,
    )
  }

  return RideRequest.create({
    userId,
    flightNo: normalizedFlightNo,
    flightDate: normalizedFlightDate,
    destinationId,
    seats,
    status: 'pending',
  })
}

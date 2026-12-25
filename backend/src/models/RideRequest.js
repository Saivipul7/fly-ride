import mongoose from 'mongoose'

function normalizeFlightNumber(value) {
  return value.replace(/\s+/g, '').toUpperCase()
}

function normalizeFlightDate(value) {
  const date = new Date(value)
  date.setUTCHours(0, 0, 0, 0)
  return date
}

const rideRequestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required'],
      index: true,
    },
    flightNo: {
      type: String,
      required: [true, 'Flight number is required'],
      trim: true,
      set: normalizeFlightNumber,
      match: [/^[A-Z0-9]+$/, 'Flight number is invalid'],
    },
    flightDate: {
      type: Date,
      required: [true, 'Flight date is required'],
      set: normalizeFlightDate,
    },
    destinationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: [true, 'Destination is required'],
      index: true,
    },
    seats: {
      type: Number,
      required: [true, 'Seats are required'],
      validate: {
        validator: Number.isInteger,
        message: 'Seats must be a whole number',
      },
      min: [1, 'Seats must be at least 1'],
      max: [4, 'Seats cannot exceed 4'],
    },
    status: {
      type: String,
      required: true,
      enum: ['pending', 'matched', 'cancelled', 'completed'],
      default: 'pending',
    },
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'RideGroup',
      default: null,
      index: true,
    },
  },
  { timestamps: true },
)

rideRequestSchema.index(
  { userId: 1, flightNo: 1, flightDate: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: { $in: ['pending', 'matched'] },
    },
    name: 'unique_active_request',
  },
)

export default mongoose.model('RideRequest', rideRequestSchema)

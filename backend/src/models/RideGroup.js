import mongoose from 'mongoose'

function normalizeFlightNumber(value) {
  return value.replace(/\s+/g, '').toUpperCase()
}

function normalizeFlightDate(value) {
  const date = new Date(value)
  date.setUTCHours(0, 0, 0, 0)
  return date
}

const rideGroupSchema = new mongoose.Schema(
  {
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
    anchorDestinationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: [true, 'Anchor destination is required'],
      index: true,
    },
    requestIds: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'RideRequest',
        },
      ],
      default: [],
    },
    seatsFilled: {
      type: Number,
      required: true,
      validate: {
        validator: Number.isInteger,
        message: 'Seats filled must be a whole number',
      },
      min: [0, 'Seats filled cannot be negative'],
      max: [4, 'Seats filled cannot exceed 4'],
      default: 0,
    },
    totalFare: {
      type: Number,
      required: [true, 'Total fare is required'],
      min: [0, 'Total fare cannot be negative'],
    },
    status: {
      type: String,
      required: true,
      enum: ['open', 'full', 'accepted', 'completed', 'cancelled'],
      default: 'open',
    },
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true },
)

rideGroupSchema.index({ flightNo: 1, flightDate: 1, status: 1 })

export default mongoose.model('RideGroup', rideGroupSchema)

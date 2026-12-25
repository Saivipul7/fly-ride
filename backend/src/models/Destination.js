import mongoose from 'mongoose'

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Destination name is required'],
      trim: true,
      maxlength: [100, 'Destination name cannot exceed 100 characters'],
    },
    lat: {
      type: Number,
      required: [true, 'Latitude is required'],
      min: [-90, 'Latitude cannot be below -90'],
      max: [90, 'Latitude cannot exceed 90'],
    },
    lng: {
      type: Number,
      required: [true, 'Longitude is required'],
      min: [-180, 'Longitude cannot be below -180'],
      max: [180, 'Longitude cannot exceed 180'],
    },
    airportDistanceKm: {
      type: Number,
      required: [true, 'Airport distance is required'],
      min: [0, 'Airport distance cannot be negative'],
    },
  },
  { timestamps: true },
)

destinationSchema.index({ name: 1 }, { unique: true })

export default mongoose.model('Destination', destinationSchema)

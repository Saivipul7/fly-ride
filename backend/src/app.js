import cors from 'cors'
import express from 'express'

import { errorHandler } from './middleware/errorHandler.js'
import { notFound } from './middleware/notFound.js'
import authRoutes from './routes/authRoutes.js'
import destinationRoutes from './routes/destinationRoutes.js'
import healthRoutes from './routes/healthRoutes.js'
import rideRoutes from './routes/rideRoutes.js'

const app = express()

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
  }),
)
app.use(express.json())

app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/destinations', destinationRoutes)
app.use('/api/rides', rideRoutes)

app.use(notFound)
app.use(errorHandler)

export default app

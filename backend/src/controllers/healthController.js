import mongoose from 'mongoose'

export function getHealth(_request, response) {
  const databaseConnected = mongoose.connection.readyState === 1

  response.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    status: databaseConnected ? 'ok' : 'degraded',
    database: databaseConnected ? 'connected' : 'disconnected',
  })
}

import 'dotenv/config'

import app from './app.js'
import {
  connectDatabase,
  disconnectDatabase,
} from './config/database.js'

const port = Number(process.env.PORT ?? 5000)

async function startServer() {
  try {
    await connectDatabase()

    const server = app.listen(port, () => {
      console.log(`Express server listening on http://localhost:${port}`)
    })

    async function shutdown(signal) {
      console.log(`${signal} received. Closing server...`)
      server.close(async () => {
        await disconnectDatabase()
        process.exit(0)
      })
    }

    process.on('SIGINT', () => shutdown('SIGINT'))
    process.on('SIGTERM', () => shutdown('SIGTERM'))
  } catch (error) {
    console.error(`Server startup failed: ${error.message}`)
    process.exitCode = 1
  }
}

startServer()

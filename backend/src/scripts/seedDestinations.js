import 'dotenv/config'

import {
  connectDatabase,
  disconnectDatabase,
} from '../config/database.js'
import { destinations } from '../data/destinations.js'
import Destination from '../models/Destination.js'

try {
  await connectDatabase()

  await Destination.bulkWrite(
    destinations.map((destination) => ({
      updateOne: {
        filter: { name: destination.name },
        update: { $set: destination },
        upsert: true,
      },
    })),
  )

  console.log(`Seeded ${destinations.length} destinations`)
} catch (error) {
  console.error(`Destination seed failed: ${error.message}`)
  process.exitCode = 1
} finally {
  await disconnectDatabase()
}

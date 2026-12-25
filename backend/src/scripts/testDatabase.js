import 'dotenv/config'

import {
  connectDatabase,
  disconnectDatabase,
} from '../config/database.js'

try {
  await connectDatabase()
  console.log('Database connection test passed')
} catch (error) {
  console.error(`Database connection test failed: ${error.message}`)
  process.exitCode = 1
} finally {
  await disconnectDatabase()
}

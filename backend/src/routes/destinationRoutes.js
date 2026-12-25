import { Router } from 'express'

import { getDestinations } from '../controllers/destinationController.js'
import { authenticate } from '../middleware/authenticate.js'

const router = Router()

router.get('/', authenticate, getDestinations)

export default router

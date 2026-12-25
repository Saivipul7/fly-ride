import { Router } from 'express'

import { bookRide } from '../controllers/rideController.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'

const router = Router()

router.post('/', authenticate, authorize('passenger'), bookRide)

export default router

import jwt from 'jsonwebtoken'

import User from '../models/User.js'
import { AppError } from '../utils/AppError.js'

export async function authenticate(request, _response, next) {
  try {
    const authorization = request.headers.authorization

    if (!authorization?.startsWith('Bearer ')) {
      throw new AppError('Authentication required', 401)
    }

    const token = authorization.slice(7)
    const secret = process.env.JWT_SECRET

    if (!secret) {
      throw new Error('JWT_SECRET is required')
    }

    const payload = jwt.verify(token, secret)
    const user = await User.findById(payload.sub).select('+tokenVersion')

    if (!user || user.tokenVersion !== payload.tokenVersion) {
      throw new AppError('Invalid or expired authentication token', 401)
    }

    request.user = user
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      next(new AppError('Invalid or expired authentication token', 401))
      return
    }

    next(error)
  }
}

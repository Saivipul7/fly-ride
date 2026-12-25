import { AppError } from '../utils/AppError.js'

export function authorize(...roles) {
  return (request, _response, next) => {
    if (!roles.includes(request.user.role)) {
      next(new AppError('You do not have permission for this action', 403))
      return
    }

    next()
  }
}

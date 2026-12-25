export function errorHandler(error, _request, response, _next) {
  let statusCode = error.statusCode ?? 500
  let message = error.message

  if (error.name === 'ValidationError') {
    statusCode = 400
    message = Object.values(error.errors)[0]?.message ?? 'Invalid input'
  } else if (error.name === 'CastError') {
    statusCode = 400
    message = 'Invalid identifier'
  } else if (error.code === 11000) {
    statusCode = 409
    message = 'A record with this value already exists'
  }

  const publicMessage =
    error.isOperational ||
    statusCode < 500 ||
    process.env.NODE_ENV === 'development'
      ? message
      : 'Internal server error'

  response.status(statusCode).json({
    success: false,
    error: {
      message: publicMessage,
      statusCode,
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
    },
  })
}

import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

import User from '../models/User.js'
import { AppError } from '../utils/AppError.js'

function createToken(user) {
  const secret = process.env.JWT_SECRET

  if (!secret) {
    throw new Error('JWT_SECRET is required')
  }

  return jwt.sign(
    {
      role: user.role,
      tokenVersion: user.tokenVersion,
    },
    secret,
    {
      subject: user.id,
      expiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
    },
  )
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
  }
}

export async function register(request, response, next) {
  try {
    const { name, email, phone, password, role } = request.body

    if (!name || !email || !phone || !password || !role) {
      throw new AppError('Name, email, phone, password and role are required', 400)
    }

    if (!['passenger', 'driver'].includes(role)) {
      throw new AppError('Role must be passenger or driver', 400)
    }

    if (password.length < 8) {
      throw new AppError('Password must be at least 8 characters', 400)
    }

    const normalizedEmail = email.trim().toLowerCase()
    const existingUser = await User.findOne({ email: normalizedEmail })

    if (existingUser) {
      throw new AppError('An account with this email already exists', 409)
    }

    const passwordHash = await bcrypt.hash(password, 12)
    const user = await User.create({
      name,
      email: normalizedEmail,
      phone,
      passwordHash,
      role,
    })

    response.status(201).json({
      success: true,
      token: createToken(user),
      user: publicUser(user),
    })
  } catch (error) {
    next(error)
  }
}

export async function login(request, response, next) {
  try {
    const { email, password } = request.body

    if (!email || !password) {
      throw new AppError('Email and password are required', 400)
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select(
      '+passwordHash +tokenVersion',
    )

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new AppError('Invalid email or password', 401)
    }

    response.json({
      success: true,
      token: createToken(user),
      user: publicUser(user),
    })
  } catch (error) {
    next(error)
  }
}

export function getCurrentUser(request, response) {
  response.json({
    success: true,
    user: publicUser(request.user),
  })
}

export async function logout(request, response, next) {
  try {
    request.user.tokenVersion += 1
    await request.user.save()

    response.json({
      success: true,
      message: 'Logged out successfully',
    })
  } catch (error) {
    next(error)
  }
}

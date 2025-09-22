import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET || 'access-secret';

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (error) {
    return null;
  }
}

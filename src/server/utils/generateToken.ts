import jwt from 'jsonwebtoken';
import { JwtPayload } from "../types/interfaces";

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET || 'access-secret';
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || 'access-secret';

export const generateToken = (payload: JwtPayload, accessTokenOnly = false) => {
  const accessToken = jwt.sign(payload, ACCESS_SECRET, {
    expiresIn: '15d',
  });

  if (accessTokenOnly) {
    return { accessToken };
  }

  const refreshToken = jwt.sign({ id: payload.id }, REFRESH_SECRET, {
    expiresIn: '30d',
  });

  return { accessToken, refreshToken };
};

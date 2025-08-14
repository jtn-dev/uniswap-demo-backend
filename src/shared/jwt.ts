import jwt from 'jsonwebtoken';
import { JWT_SECRET } from './config.js';

// Minimal JWT payload we keep in the session token
export type AuthTokenPayload = {
  // EOA address that successfully completed SIWE
  address: `0x${string}`;
};

// Create a short-lived signed token to authenticate protected endpoints
export function signAuthToken(payload: AuthTokenPayload, expiresIn: string = '1d'): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

// Validate incoming Bearer tokens; return null if invalid/expired
export function verifyAuthToken(token: string): AuthTokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthTokenPayload;
  } catch {
    return null;
  }
}



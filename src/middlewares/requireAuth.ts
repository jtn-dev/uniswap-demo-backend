import { Request, Response, NextFunction } from 'express';
import { verifyAuthToken } from '../shared/jwt.js';

declare global {
  // Attach the authenticated address to the request after JWT verification
  namespace Express {
    interface Request {
      ethAddress?: `0x${string}`;
    }
  }
}

// Require a valid Bearer token and expose the EOA address to downstream handlers
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Missing Authorization header' });
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ error: 'Invalid Authorization header' });

  const payload = verifyAuthToken(token);
  if (!payload) return res.status(401).json({ error: 'Invalid or expired token' });

  req.ethAddress = payload.address;
  next();
}



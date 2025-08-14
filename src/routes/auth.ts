import { Router } from 'express';
import { SiweMessage } from 'siwe';
import { z } from 'zod';
import { signAuthToken } from '../shared/jwt.js';

export const authRouter = Router();

// Simple in-memory nonce registry for demo purposes only.
// We track issued nonces and require clients to echo them in SIWE messages.
const issuedNonces = new Set<string>();

// Request a server-issued nonce that the client must echo in the SIWE message
authRouter.get('/nonce', (req, res) => {
  // Cryptographically strong nonce is ideal; here we use random base36 for simplicity
  const nonce = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).slice(0, 17);
  issuedNonces.add(nonce);
  res.json({ nonce });
});

const siweSchema = z.object({
  message: z.string(),
  signature: z.string(),
});

// Verify SIWE message signature and mint a JWT for authenticated calls
authRouter.post('/verify', async (req, res) => {
  const parsed = siweSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' });

  try {
    const { message, signature } = parsed.data;
    const siweMessage = new SiweMessage(message);
    const fields = await siweMessage.verify({ signature });

    if (!fields.success) return res.status(401).json({ error: 'Invalid SIWE signature' });
    const address = fields.data.address as `0x${string}`;
    const nonce = fields.data.nonce;

    // Require that the nonce was previously issued by this server (simple replay protection)
    if (!nonce || !issuedNonces.has(nonce)) {
      return res.status(401).json({ error: 'Unrecognized nonce' });
    }
    // One-time use nonce
    issuedNonces.delete(nonce);

    // Optional: check nonce or domain/audience here for stricter security
    // For interview/demo simplicity, we skip a persistent nonce check

    const token = signAuthToken({ address }, '1d');
    res.json({ address, token });
  } catch (err) {
    console.error('SIWE verify error', err);
    res.status(400).json({ error: 'Malformed SIWE message' });
  }
});

export default authRouter;



import { Router } from 'express';
import { z } from 'zod';
import fetch from 'node-fetch';
import { UNISWAP_V2_SUBGRAPH, UNISWAP_V3_SUBGRAPH } from '../shared/config.js';

export const poolsRouter = Router();

const listSchema = z.object({
  protocol: z.enum(['v2', 'v3']).default('v2'),
  first: z.number().int().min(1).max(100).default(20),
  skip: z.number().int().min(0).max(1000).default(0),
});

// Fetch indexed pool/liquidity data from The Graph for quick demos
poolsRouter.get('/', async (req, res) => {
  const parsed = listSchema.safeParse({
    protocol: (req.query.protocol as string) ?? 'v2',
    first: req.query.first ? Number(req.query.first) : 20,
    skip: req.query.skip ? Number(req.query.skip) : 0,
  });
  if (!parsed.success) return res.status(400).json({ error: 'Invalid query' });

  const { protocol, first, skip } = parsed.data;
  const endpoint = protocol === 'v2' ? UNISWAP_V2_SUBGRAPH : UNISWAP_V3_SUBGRAPH;

  // Choose the appropriate GraphQL query for v2 pairs vs v3 pools
  const query = protocol === 'v2'
    ? `query ($first: Int!, $skip: Int!) {
        pairs(first: $first, skip: $skip, orderBy: reserveUSD, orderDirection: desc) {
          id
          token0 { id symbol name decimals }
          token1 { id symbol name decimals }
          reserveUSD
          volumeUSD
          totalSupply
        }
      }`
    : `query ($first: Int!, $skip: Int!) {
        pools(first: $first, skip: $skip, orderBy: totalValueLockedUSD, orderDirection: desc) {
          id
          token0 { id symbol name decimals }
          token1 { id symbol name decimals }
          feeTier
          totalValueLockedUSD
          volumeUSD
          liquidity
        }
      }`;

  try {
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ query, variables: { first, skip } }),
    });
    type GraphResponse = {
      data?: unknown;
      errors?: Array<{ message?: string }>;
    };
    const json = (await resp.json()) as GraphResponse;
    if (json.errors && json.errors.length > 0) {
      return res.status(400).json({ error: json.errors[0]?.message ?? 'Graph error' });
    }
    res.json(json.data ?? {});
  } catch (err) {
    console.error('Subgraph error', err);
    res.status(400).json({ error: 'Failed to fetch pools' });
  }
});

export default poolsRouter;



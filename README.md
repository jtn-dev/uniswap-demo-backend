## Uniswap Demo Backend (TypeScript + Express)

Demo backend featuring:

- SIWE (Sign-In with Ethereum) auth flow with JWT session
- Swap endpoint that builds Uniswap V2 swap calldata
- Liquidity endpoints (add/remove) that build Uniswap V2 add/remove calldata
- Indexed pool data via The Graph for Uniswap v2/v3

### Quickstart

1) Prepare env and install deps

```bash
cp .env.example .env # or create .env with the keys below
npm i
```

If you cannot create `.env.example`, put these in your `.env`:

```
PORT=4000
NODE_ENV=development
JWT_SECRET=replace-with-a-long-random-string
RPC_URL=https://ethereum.publicnode.com
CHAIN_ID=1
UNISWAP_V2_SUBGRAPH=https://api.thegraph.com/subgraphs/name/uniswap/uniswap-v2
UNISWAP_V3_SUBGRAPH=https://api.thegraph.com/subgraphs/name/uniswap/uniswap-v3
```

2) Run dev server

```bash
npm run dev
```

Server: http://localhost:4000

### Endpoints

- GET `/health`
- GET `/auth/nonce`
- POST `/auth/verify` { message, signature } -> { token }
- POST `/swap` { tokenIn, tokenOut, amountIn, recipient?, slippageBps? }
- POST `/liquidity/add`
- POST `/liquidity/remove`
- GET `/pools?protocol=v2|v3&first=20&skip=0`

Use the JWT as `Authorization: Bearer <token>` for protected routes.

### Notes

- For production: persist nonces and sessions, validate SIWE domain/aud, harden CORS, and add rate limits.
- Liquidity routes can be expanded by encoding add/remove calls similarly to swap using the router ABI.
- Change `RPC_URL` and subgraph endpoints to target your preferred network.

### Example requests

Add liquidity (ETH + ERC20):

```bash
curl -X POST http://localhost:4000/liquidity/add \
  -H 'content-type: application/json' \
  -H 'Authorization: Bearer <JWT>' \
  -d '{
    "tokenA": "ETH",
    "tokenB": "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
    "amountADesired": "1000000000000000",
    "amountBDesired": "0"
  }'
```

Remove liquidity (ERC20 + ERC20):

```bash
curl -X POST http://localhost:4000/liquidity/remove \
  -H 'content-type: application/json' \
  -H 'Authorization: Bearer <JWT>' \
  -d '{
    "tokenA": "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    "tokenB": "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
    "liquidity": "1000000000000000000"
  }'
```

Note: amounts are wei. For human-readable inputs, extend endpoints to auto-fetch decimals and convert using `viem` `parseUnits`.



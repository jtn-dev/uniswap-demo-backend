import dotenv from 'dotenv';
dotenv.config();

// Basic environment config with sensible defaults for a demo server
export const PORT = Number(process.env.PORT ?? 4000);
export const NODE_ENV = process.env.NODE_ENV ?? 'development';
export const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-secret-change-me';

// RPC endpoint and target chain (mainnet by default). Swap if targeting testnets.
export const RPC_URL = process.env.RPC_URL ?? 'https://ethereum.publicnode.com';
export const CHAIN_ID = Number(process.env.CHAIN_ID ?? 1);

// Subgraph endpoints for indexing queries
export const UNISWAP_V2_SUBGRAPH =
  process.env.UNISWAP_V2_SUBGRAPH ?? 'https://api.thegraph.com/subgraphs/name/uniswap/uniswap-v2';
export const UNISWAP_V3_SUBGRAPH =
  process.env.UNISWAP_V3_SUBGRAPH ?? 'https://api.thegraph.com/subgraphs/name/uniswap/uniswap-v3';

// Well-known addresses on mainnet. Swap if targeting another chain.
export const UNISWAP_V2_ROUTER_ADDRESS = '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D';
export const WETH_ADDRESS_MAINNET = '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2';



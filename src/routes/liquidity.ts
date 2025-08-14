import { Router } from 'express';
import { z } from 'zod';
import { createPublicClient, http, parseUnits, getAddress, encodeFunctionData } from 'viem';
import { mainnet } from 'viem/chains';
import { CHAIN_ID, RPC_URL, UNISWAP_V2_ROUTER_ADDRESS, WETH_ADDRESS_MAINNET } from '../shared/config.js';
import { requireAuth } from '../middlewares/requireAuth.js';
import { uniswapV2RouterAbi } from '../shared/abis/uniswapV2Router.js';

export const liquidityRouter = Router();

const publicClient = createPublicClient({ chain: mainnet, transport: http(RPC_URL) });

const addSchema = z.object({
  tokenA: z.string(), // ERC-20 address or 'ETH'
  tokenB: z.string(), // ERC-20 address or 'ETH'
  amountADesired: z.string(),
  amountBDesired: z.string(),
  amountAMin: z.string().optional(),
  amountBMin: z.string().optional(),
  recipient: z.string().optional(),
});

// Build calldata for Uniswap V2 add liquidity flows for client-side signing
liquidityRouter.post('/add', requireAuth, async (req, res) => {
  const parsed = addSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' });
  const { tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, recipient } = parsed.data;
  const caller = req.ethAddress!;

  try {
    const isEthA = tokenA.toLowerCase() === 'eth';
    const isEthB = tokenB.toLowerCase() === 'eth';
    if (isEthA && isEthB) return res.status(400).json({ error: 'Both tokens cannot be ETH' });

    const to = (recipient ? getAddress(recipient) : caller) as `0x${string}`;
    const deadline = BigInt(Math.floor(Date.now() / 1000) + 60 * 20);

    // Parse amounts. If minimums not supplied, default to 95% of desired
    const amountADesiredWei = BigInt(amountADesired);
    const amountBDesiredWei = BigInt(amountBDesired);
    const amountAMinWei = amountAMin ? BigInt(amountAMin) : (amountADesiredWei * 95n) / 100n;
    const amountBMinWei = amountBMin ? BigInt(amountBMin) : (amountBDesiredWei * 95n) / 100n;

    let data: `0x${string}`;
    let value = 0n;

    if (isEthA || isEthB) {
      // One side is ETH -> use addLiquidityETH(token, amountTokenDesired, amountTokenMin, amountETHMin, to, deadline)
      const token = getAddress(isEthA ? tokenB : tokenA) as `0x${string}`;
      const amountTokenDesired = isEthA ? amountBDesiredWei : amountADesiredWei;
      const amountTokenMin = isEthA ? amountBMinWei : amountAMinWei;
      const amountETHMin = isEthA ? amountAMinWei : amountBMinWei;
      value = isEthA ? amountADesiredWei : amountBDesiredWei;

      data = encodeFunctionData({
        abi: uniswapV2RouterAbi,
        functionName: 'addLiquidityETH',
        args: [token, amountTokenDesired, amountTokenMin, amountETHMin, to, deadline],
      });
    } else {
      // Both are ERC20 -> addLiquidity(tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, to, deadline)
      const tokenAAddr = getAddress(tokenA) as `0x${string}`;
      const tokenBAddr = getAddress(tokenB) as `0x${string}`;
      data = encodeFunctionData({
        abi: uniswapV2RouterAbi,
        functionName: 'addLiquidity',
        args: [tokenAAddr, tokenBAddr, amountADesiredWei, amountBDesiredWei, amountAMinWei, amountBMinWei, to, deadline],
      });
    }

    return res.json({
      to: UNISWAP_V2_ROUTER_ADDRESS,
      data,
      value: value.toString(),
      metadata: {
        deadline: Number(deadline),
        tokenA,
        tokenB,
        amountADesired: amountADesiredWei.toString(),
        amountBDesired: amountBDesiredWei.toString(),
        amountAMin: amountAMinWei.toString(),
        amountBMin: amountBMinWei.toString(),
      },
    });
  } catch (err) {
    console.error('Add liquidity build error', err);
    return res.status(400).json({ error: 'Failed to build add liquidity transaction' });
  }
});

const removeSchema = z.object({
  tokenA: z.string(),
  tokenB: z.string(),
  liquidity: z.string(), // LP token amount in wei
  amountAMin: z.string().optional(),
  amountBMin: z.string().optional(),
  recipient: z.string().optional(),
});

liquidityRouter.post('/remove', requireAuth, async (req, res) => {
  const parsed = removeSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' });
  const { tokenA, tokenB, liquidity, amountAMin, amountBMin, recipient } = parsed.data;
  const caller = req.ethAddress!;

  try {
    const isEthA = tokenA.toLowerCase() === 'eth';
    const isEthB = tokenB.toLowerCase() === 'eth';
    if (isEthA && isEthB) return res.status(400).json({ error: 'Both tokens cannot be ETH' });

    const to = (recipient ? getAddress(recipient) : caller) as `0x${string}`;
    const deadline = BigInt(Math.floor(Date.now() / 1000) + 60 * 20);

    const liquidityWei = BigInt(liquidity);
    const amountAMinWei = BigInt(amountAMin ?? '0');
    const amountBMinWei = BigInt(amountBMin ?? '0');

    let data: `0x${string}`;

    if (isEthA || isEthB) {
      // One side is ETH -> removeLiquidityETH(token, liquidity, amountTokenMin, amountETHMin, to, deadline)
      const token = getAddress(isEthA ? tokenB : tokenA) as `0x${string}`;
      const amountTokenMin = isEthA ? amountBMinWei : amountAMinWei;
      const amountETHMin = isEthA ? amountAMinWei : amountBMinWei;
      data = encodeFunctionData({
        abi: uniswapV2RouterAbi,
        functionName: 'removeLiquidityETH',
        args: [token, liquidityWei, amountTokenMin, amountETHMin, to, deadline],
      });
    } else {
      // Both are ERC20 -> removeLiquidity(tokenA, tokenB, liquidity, amountAMin, amountBMin, to, deadline)
      const tokenAAddr = getAddress(tokenA) as `0x${string}`;
      const tokenBAddr = getAddress(tokenB) as `0x${string}`;
      data = encodeFunctionData({
        abi: uniswapV2RouterAbi,
        functionName: 'removeLiquidity',
        args: [tokenAAddr, tokenBAddr, liquidityWei, amountAMinWei, amountBMinWei, to, deadline],
      });
    }

    return res.json({
      to: UNISWAP_V2_ROUTER_ADDRESS,
      data,
      value: '0',
      metadata: {
        deadline: Number(deadline),
        tokenA,
        tokenB,
        liquidity: liquidityWei.toString(),
        amountAMin: amountAMinWei.toString(),
        amountBMin: amountBMinWei.toString(),
      },
    });
  } catch (err) {
    console.error('Remove liquidity build error', err);
    return res.status(400).json({ error: 'Failed to build remove liquidity transaction' });
  }
});

export default liquidityRouter;



import { Router } from 'express';
import { z } from 'zod';
import { createPublicClient, erc20Abi, http, parseUnits, getAddress, encodeFunctionData } from 'viem';
import { mainnet } from 'viem/chains';
import { CHAIN_ID, RPC_URL, UNISWAP_V2_ROUTER_ADDRESS, WETH_ADDRESS_MAINNET } from '../shared/config.js';
import { requireAuth } from '../middlewares/requireAuth.js';
import { uniswapV2RouterAbi } from '../shared/abis/uniswapV2Router.js';

export const swapRouter = Router();

// Read-only client for on-chain data. We return calldata for clients to sign/submit.
const publicClient = createPublicClient({ chain: mainnet, transport: http(RPC_URL) });

const swapSchema = z.object({
  tokenIn: z.string(), // ERC-20 token address or 'ETH'
  tokenOut: z.string(), // ERC-20 token address or 'ETH'
  amountIn: z.string(), // decimal string amount in human units
  recipient: z.string().optional(), // defaults to caller address
  slippageBps: z.number().int().min(1).max(5000).default(50), // 0.50% default
});

// Build Uniswap V2 swap calldata for client-side signing/submission.
// Production systems often also fetch quotes precisely and/or execute on server.
swapRouter.post('/', requireAuth, async (req, res) => {
  const parsed = swapSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' });

  const { tokenIn, tokenOut, amountIn, recipient, slippageBps } = parsed.data;
  const caller = req.ethAddress!;

  try {
    // Resolve ETH sentinel to WETH for router usage
    const isEthIn = tokenIn.toLowerCase() === 'eth';
    const isEthOut = tokenOut.toLowerCase() === 'eth';

    const tokenInAddress = isEthIn ? WETH_ADDRESS_MAINNET : getAddress(tokenIn);
    const tokenOutAddress = isEthOut ? WETH_ADDRESS_MAINNET : getAddress(tokenOut);

    // Fetch decimals for proper unit conversion
    const [decimalsIn, decimalsOut] = await Promise.all([
      publicClient.readContract({ address: tokenInAddress as `0x${string}`, abi: erc20Abi, functionName: 'decimals' }),
      publicClient.readContract({ address: tokenOutAddress as `0x${string}`, abi: erc20Abi, functionName: 'decimals' }),
    ]);

    const amountInWei = parseUnits(amountIn, Number(decimalsIn));

    // Minimal path; advanced multi-hop routing omitted for brevity
    const path: `0x${string}`[] = [tokenInAddress as `0x${string}`, tokenOutAddress as `0x${string}`];

    // Naive minOut: amountIn * (1 - slippage). Replace with real quote in production.
    const minOut = (amountInWei * BigInt(10000 - slippageBps)) / 10000n;

    const to = (recipient ? getAddress(recipient) : caller) as `0x${string}`;
    const deadline = BigInt(Math.floor(Date.now() / 1000) + 60 * 20); // 20 minutes

    // Encode function and params depending on ETH involvement
    let calldata: `0x${string}`;
    let value: bigint = 0n;

    if (isEthIn && !isEthOut) {
      // swapExactETHForTokens(uint amountOutMin, address[] calldata path, address to, uint deadline)
      calldata = encodeFunctionData({
        abi: uniswapV2RouterAbi,
        functionName: 'swapExactETHForTokens',
        args: [minOut, path, to, deadline],
      });
      value = amountInWei;
    } else if (!isEthIn && isEthOut) {
      // swapExactTokensForETH(uint amountIn, uint amountOutMin, address[] calldata path, address to, uint deadline)
      calldata = encodeFunctionData({
        abi: uniswapV2RouterAbi,
        functionName: 'swapExactTokensForETH',
        args: [amountInWei, minOut, path, to, deadline],
      });
    } else {
      // swapExactTokensForTokens(uint amountIn, uint amountOutMin, address[] calldata path, address to, uint deadline)
      calldata = encodeFunctionData({
        abi: uniswapV2RouterAbi,
        functionName: 'swapExactTokensForTokens',
        args: [amountInWei, minOut, path, to, deadline],
      });
    }

    res.json({
      to: UNISWAP_V2_ROUTER_ADDRESS,
      data: calldata,
      value: value.toString(),
      // Client should also ensure allowance if tokenIn is ERC20 and not ETH
      // Include some metadata to help the client
      metadata: {
        tokenIn: tokenInAddress,
        tokenOut: tokenOutAddress,
        amountInWei: amountInWei.toString(),
        minOutWei: minOut.toString(),
        deadline: Number(deadline),
      },
    });
  } catch (err) {
    console.error('Swap build error', err);
    res.status(400).json({ error: 'Failed to build swap transaction' });
  }
});

export default swapRouter;



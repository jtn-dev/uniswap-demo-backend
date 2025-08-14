# Uniswap V3 Demo Backend Documentation

I've created a comprehensive documentation file for building your demo backend with all the requested features. Here's a summary of what's covered:

## Network Recommendation: **Sepolia Testnet**

**Why Sepolia is the best choice:**

- Primary Ethereum testnet after Goerli deprecation[^1][^2][^3]
- No token scarcity issues (unlike Goerli)[^4]
- Excellent RPC provider coverage and faucet availability[^5][^6][^4]
- Fast development cycles with 12-15 second block times
- Free testnet ETH from multiple reliable faucets[^7][^8]


## Key Contract Addresses (Sepolia Testnet)

From the official Uniswap deployment documentation, here are the essential contracts:[^9]

- **SwapRouter02**: `0x3bFA4769FB09eefC5a80d6E87c3B9C650f7Ae48E` (Recommended)
- **NonfungiblePositionManager**: `0x1238536071E1c677A632429e3655c799b22cDA52`
- **QuoterV2**: `0xEd1f6473345F45b75F8179591dd5bA1888cf2FB3`
- **UniswapV3Factory**: `0x0227628f3F023bb0B980b67D528571c95c6DaC1c`
- **WETH**: `0xfff9976782d46cc05630d1f6ebab18b2324d6b14`

**Important Note**: The legacy SwapRouter is not deployed on Sepolia - use SwapRouter02 instead.[^10][^9]

## Technology Stack

**Core Libraries for SIWE + WalletConnect v2:**

- `siwe` - Official Sign-In with Ethereum library[^11][^12][^13]
- `@walletconnect/sign-client` - WalletConnect v2 SDK[^14][^15]
- `ethers` v6 - Ethereum interaction[^16]
- `jsonwebtoken` - JWT session management[^17][^18]
- `express` + TypeScript for the API server


## Free RPC Endpoints

The documentation includes 8+ free Sepolia RPC endpoints:[^4][^5]

- Alchemy public endpoint
- Multiple reliable public providers
- Guidance on rate limits and usage


## Complete Implementation

The documentation provides **working code examples** for:

1. **SIWE Authentication Flow** - Complete implementation with nonce generation, message verification, and JWT sessions[^12][^11]
2. **Swap Endpoint** - Quote and execute functionality using QuoterV2 and SwapRouter02[^19][^9]
3. **Liquidity Management** - Add/remove liquidity via NonfungiblePositionManager[^20][^9]
4. **Pool Data Indexing** - Basic pool information retrieval (with notes on using The Graph for advanced indexing)[^21][^22][^23]

## Postman API Examples

The documentation includes complete Postman request examples for:

- SIWE authentication flow
- Token swap quotes and execution
- Liquidity position management
- Pool data queries


## Key Features

- **Minimal Viable Implementation** - Prioritizes working code over scalability as requested
- **TypeScript Throughout** - Full type safety
- **JWT Sessions** - Secure session management after SIWE verification
- **Error Handling** - Comprehensive error responses
- **Production Notes** - Security considerations and scaling guidance

The documentation file contains everything you need to get started immediately, with copy-paste ready code that follows current best practices for Sepolia testnet development with Uniswap v3.

<div style="text-align: center">⁂</div>

[^1]: https://polygon.technology/blog/polygon-pos-and-polygon-zkevm-new-testnets-for-polygon-protocols

[^2]: https://breet.io/blog/best-testnets-blockchain-development

[^3]: https://trustwallet.com/blog/blockchain/blockchain-mainnet-vs-testnet

[^4]: https://www.alchemy.com/overviews/sepolia-rpc-providers

[^5]: https://www.comparenodes.com/library/public-endpoints/ethereum/

[^6]: https://www.ankr.com/blog/ethereum-testnets-ultimate-guide/

[^7]: https://getblock.io/blog/add-ethereum-sepolia-testnet-metamask/

[^8]: https://cloud.google.com/application/web3/faucet/ethereum/sepolia

[^9]: https://docs.uniswap.org/contracts/v3/reference/deployments/ethereum-deployments

[^10]: https://stackoverflow.com/questions/78132041/uniswap-not-working-on-sepolia-network-getting-error

[^11]: https://1.x.wagmi.sh/examples/sign-in-with-ethereum

[^12]: https://docs.login.xyz/sign-in-with-ethereum/quickstart-guide/creating-siwe-messages

[^13]: https://github.com/spruceid/siwe

[^14]: https://www.npmjs.com/package/@walletconnect/sign-client

[^15]: https://specs.walletconnect.com/2.0/specs/clients/sign/wallet-authentication

[^16]: https://github.com/ethers-io/ethers.js

[^17]: https://github.com/auth0/express-jwt

[^18]: https://www.digitalocean.com/community/tutorials/nodejs-jwt-expressjs

[^19]: https://docs.uniswap.org/contracts/v3/reference/periphery/SwapRouter

[^20]: https://docs.uniswap.org/contracts/v3/reference/periphery/NonfungiblePositionManager

[^21]: https://docs.chainstack.com/docs/subgraphs-tutorial-indexing-uniswap-data

[^22]: https://docs.uniswap.org/api/subgraph/guides/v3-examples

[^23]: https://docs.uniswap.org/api/subgraph/overview

[^24]: https://www.npmjs.com/package/@txnlab/use-wallet/v/2.8.0

[^25]: https://github.com/TxnLab/use-wallet-js

[^26]: https://www.reddit.com/r/ethdev/comments/1gcr345/create_a_swap_with_uniswap_in_sepolia_testnet/

[^27]: https://blog.berachain.com/blog/berachain-wallet-connect-with-thirdweb-sdk

[^28]: https://github.com/Uniswap/docs/issues/649

[^29]: https://www.transfi.com/blog/what-is-a-testnet-blockchain-testnets-explained

[^30]: https://github.com/Concordium/concordium-node-sdk-js

[^31]: https://docs.uniswap.org/contracts/v3/reference/deployments/

[^32]: https://blog.thirdweb.com/mainnet-vs-testnet-whats-the-difference/

[^33]: https://www.callstack.com/blog/build-modern-web3-dapps-on-ethereum-with-react-native-and-viem

[^34]: https://docs.mode.network/user-guides/mainnet-contract-addresses/testnet-contract-addresses

[^35]: https://docs.tatum.io/docs/introducing-mainnet-and-testnet

[^36]: https://infograins.com/blog/upgrade-to-walletconnect-v2-for-effortless-transactions/

[^37]: https://sepolia.etherscan.io/address/0xa8cdbf4dbc0bf9598d64770a22fd0e94d479302c

[^38]: https://stackoverflow.com/questions/78516371/uniswapv3-deployment-issue-unrecognizedcontract-unknown

[^39]: https://www.comparenodes.com/blog/best-free-unichain-rpc-endpoints-2024/

[^40]: https://www.youtube.com/watch?v=dNVAAIacU60

[^41]: https://docs.reown.com/appkit/javascript/core/siwe

[^42]: https://uniswap-v3.readthedocs.io/en/latest/uniswap.v3.html

[^43]: https://docs.login.xyz/sign-in-with-ethereum/quickstart-guide

[^44]: https://gist.github.com/BlockmanCodes/d50eadf80447db00a99df2559700054e

[^45]: https://onfinality.io/networks/eth-sepolia

[^46]: https://www.quicknode.com/guides/defi/dexs/how-to-swap-tokens-on-uniswap-v3

[^47]: https://forum.dfinity.org/t/ic-siwe-sign-in-with-ethereum-support-libraries-for-ic/25306

[^48]: https://dev.to/tomtomdu73/implementing-siwe-with-walletconnects-appkit-in-nextjs-4723

[^49]: https://wagmi.sh/react/guides/connect-wallet

[^50]: https://www.npmjs.com/package/@walletconnect/node

[^51]: https://www.npmjs.com/package/@web3auth%2Fwallet-connect-v2-adapter

[^52]: https://www.alchemy.com/dapps/uniswap-subgraph

[^53]: https://github.com/johnnyleejy/walletconnect-web-examples

[^54]: https://docs.reown.com/appkit/vue/core/siwe

[^55]: https://github.com/reown-com/web-examples

[^56]: https://github.com/topics/siwe?l=typescript\&o=asc\&s=forks

[^57]: https://www.youtube.com/watch?v=h9GvpUkEYDs

[^58]: https://codesandbox.io/examples/package/@web3-react/walletconnect-v2

[^59]: https://github.com/taherfattahi/sample-wallet

[^60]: https://stackoverflow.com/questions/70412541/using-the-uniswap-v3-subgraph-or-other-options-how-to-find-liquidity-pools-cont

[^61]: https://codesandbox.io/examples/package/@walletconnect/types

[^62]: https://www.youtube.com/watch?v=UUgx4ndTsm0

[^63]: https://github.com/callstack/web3-react-native-siwe

[^64]: https://www.fullstackfoundations.com/blog/passport-jwt

[^65]: https://gist.github.com/BlockmanCodes/d0068cfc56ab67925dfd4b854ffea8fc

[^66]: https://docs.login.xyz/sign-in-with-ethereum/quickstart-guide/implement-the-frontend

[^67]: https://www.npmjs.com/package/express-session-jwt

[^68]: https://www.npmjs.com/package/siwe

[^69]: https://www.npmjs.com/package/@uniswap%2Fswap-router-contracts

[^70]: https://stackoverflow.com/questions/49466520/can-we-use-jwt-for-session-management

[^71]: https://javascript.plainenglish.io/session-authentication-with-node-js-express-passport-and-mongodb-ffd1eea4521c

[^72]: https://viem.sh

[^73]: https://ppl-ai-code-interpreter-files.s3.amazonaws.com/web/direct-files/9abf1b53e90ca6a2c63aeab159a1fd25/8a04e36e-7d45-47ea-931b-583a274f7d99/6e141b73.md


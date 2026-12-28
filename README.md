# Word of Choice

An art, social, and onchain experiment where users can mint their own expressions as NFTs.

## Project Structure

```
wordofchoice/
├── frontend/               # Static HTML, JavaScript, styles and assets
├── package.json            # npm workspace and build-tool overrides
├── package-lock.json       # Single lockfile for the workspace
│
├── contracts/              # Smart Contracts
│   ├── src/               # Solidity Source Code
│   │   └── WordOfChoice.sol
│   ├── test/              # Contract Tests
│   ├── scripts/           # Deployment Scripts
│   └── hardhat.config.js  # Hardhat Configuration
│
├── .gitignore
└── README.md
```

## Development

Use Node 24 and run the following from the repository root. The static
frontend has no npm install step. The contracts workspace shares the root
lockfile. Use `npm ls --all` and `npm audit` to check the full toolchain.

```bash
npm ci
npm run contracts:compile
npm run contracts:test
```

Local tests use the in-memory Hardhat network. They need no wallet or RPC
credentials. The OpenZeppelin version is pinned to keep Solidity builds
reproducible across dependency refreshes.

### Contract dependencies

Hardhat 2 loads the Ethers, Chai matchers and verification plugins directly.
The project does not use Toolbox's gas reporter, coverage or TypeChain plugins.
The gas reporter and network helpers introduce legacy dependencies on `elliptic`.

Hardhat and Verify also use `@ethersproject/abi@5.8.0`. Its only import from
`@ethersproject/hash` is `id`. A scoped npm alias provides that export from the
same Ethers 6 release used by the tests. Keep the two Ethers versions aligned.
Recheck this alias when upgrading the ABI package. The toolchain tests compare
function and error selectors and event topics against the compiled contract
and check that the workspace lock remains free of `elliptic`.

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
lockfile. npm 12 recognizes the scoped overrides when checking the dependency
tree with `npm ls --all`.

```bash
npm ci
npm run contracts:compile
npm run contracts:test
```

Local tests use the in-memory Hardhat network. They need no wallet or RPC
credentials. The OpenZeppelin version is pinned to keep Solidity builds
reproducible across dependency refreshes.

# Blockchain Smart Contracts 🚀  
### High-Quality Solidity Contracts • Hardhat • EVM Development • Testnets

This repository contains a professional collection of reusable, production-grade smart contracts written in **Solidity**, along with a complete **Hardhat** environment for development, testing, deployment, and verification.

These contracts are designed as a foundation for NFT collections, tokenized assets, fintech + Web3 integrations, automated pipelines (n8n), and decentralized apps (DApps).

---

## 🔥 Features

- **ERC-20 Token Implementation** (mintable, burnable, pausable)
- **ERC-721 NFT Contract** with metadata, minting, and royalties (EIP-2981)
- **Role-based Access Control** using `AccessControl`
- **Ownable Patterns** for administrative operations
- **Hardhat environment** ready for deployment and verification
- **Unit testing** with Mocha + Chai
- **Deployment scripts** for testnets (Sepolia, Polygon, Base, BSC Testnet)
- **Environment variables** using `.env.example`
- **Upgradeable-ready structure** (OpenZeppelin)
- **High-quality structure for real projects**

---

## 📁 Project Structure

```
blockchain-smartcontracts/
│
├── contracts/
│   ├── TokenERC20.sol          # Example ERC-20 Token
│   ├── NFTCollection.sol       # ERC-721 Contract with Royalties
│   ├── AccessRoles.sol         # AccessControl Roles
│   └── utils/
│       └── Counters.sol        # Internal utils if required
│
├── scripts/
│   ├── deploy-token.js         # Deploy ERC-20
│   ├── deploy-nft.js           # Deploy NFT Contract
│   └── verify.js               # Etherscan Verification
│
├── test/
│   ├── token.test.js
│   ├── nft.test.js
│   └── access.test.js
│
├── .env.example
├── hardhat.config.js
├── package.json
└── README.md
```

---

## ⚙️ Tech Stack

- **Solidity 0.8.x**
- **Hardhat**
- **OpenZeppelin Contracts**
- **Node.js**
- **Mocha + Chai Testing**
- **dotenv**
- **Alchemy / Infura RPCs**

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Create your `.env`
```
API_URL="YOUR_RPC_URL"
PRIVATE_KEY="YOUR_PRIVATE_KEY"
ETHERSCAN_API_KEY="YOUR_KEY"
```

### 3. Compile contracts
```bash
npx hardhat compile
```

### 4. Run tests
```bash
npx hardhat test
```

### 5. Deploy (example: Sepolia Testnet)
```bash
npx hardhat run scripts/deploy-nft.js --network sepolia
```

### 6. Verify on Etherscan
```bash
npx hardhat verify <DEPLOYED_ADDRESS> --network sepolia
```

---

## 🧩 Included Smart Contracts

### **ERC-20 Token**
- Mintable  
- Burnable  
- Pausable  
- Decimals configurable  
- Access control for minting  

### **ERC-721 NFT Collection**
- Custom metadata URI  
- Royalties (EIP-2981)  
- Restricted minting roles  
- Compatible with OpenSea & marketplaces  

### **AccessRoles.sol**
Reusable model for:
- `ADMIN_ROLE`
- `MINTER_ROLE`
- `PAUSER_ROLE`
- `UPGRADER_ROLE`

Perfect for NFT/DApps with multi-tier control.

---

## 🔒 Security & Best Practices

All contracts follow:
- Checks-Effects-Interactions pattern  
- OpenZeppelin security standards  
- Minimal external calls  
- Restricted minting  
- Role separation  
- No hardcoded secrets  
- Deployment via environment variables  

This repository is **safe to make public**, as long as:
- PRIVATE keys remain in `.env` (never commit it)
- RPC URLs remain in `.env`
- Production configs stay out of Git

---

## 🧪 Testing

Tests include:
- ERC-20 minting, burning, transfers  
- NFT minting & metadata  
- Role checking  
- Negative tests (invalid mint, unauthorized access)  
- Event emissions  

Run:
```bash
npx hardhat test
```

---

## 🌐 Supported Networks

- Ethereum (Sepolia, Holesky)
- Polygon (Testnet)
- Base Goerli
- Binance Smart Chain Testnet
- Avalanche Fuji
- Any EVM-compatible testnet

---

## 📦 Deployment Pipeline (optional)

You can enable automated deployments using GitHub Actions:

- Install dependencies  
- Compile  
- Run tests  
- Deploy to testnet  
- Verify contract  

Workflow template included soon.

---

## 📘 Roadmap

- Add ERC-1155 multi-asset contract  
- Add upgradeable pattern (UUPS)  
- Add gas benchmarking  
- Add Hardhat tasks for mass minting  
- Integrate with nft-minter-dapp repository  

---

## 🧑‍💻 Author

Created by **Carlos Loria**  
Full-Stack .NET • Blazor • React • Azure • Web3 • IA • Fintech

---

## ⭐ If this helps you, star the repo!

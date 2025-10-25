# ☕ ChaiPeelo - Buy Me Chai DApp

A decentralized application (dApp) where users can "buy chai" by sending cryptocurrency and leaving personalized messages. Built with Solidity smart contracts and React frontend.

![Chai Peelo](https://img.shields.io/badge/Status-Ready%20for%20Deployment-brightgreen)
![Solidity](https://img.shields.io/badge/Solidity-0.8.17-blue)
![React](https://img.shields.io/badge/React-19.1.1-61dafb)
![Ethers.js](https://img.shields.io/badge/Ethers.js-6.15.0-purple)

## 🚀 Features

- **Smart Contract**: Secure chai buying with message storage
- **Web3 Integration**: MetaMask wallet connection
- **Message Board**: View all chai purchases with messages
- **Responsive Design**: Mobile-friendly interface
- **Multi-network Support**: Ethereum mainnet, testnets, and local development

## 📁 Project Structure

```
ChaiPeelo/
├── contracts/           # Smart contracts
│   └── chai.sol        # Main chai contract
├── scripts/            # Deployment scripts
│   └── deploy.js       # Contract deployment
├── ChaiPeelo/          # Frontend React app
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── assets/     # Images and assets
│   │   └── contract-config.json # Contract ABI & address
│   └── dist/          # Built frontend
├── .env               # Environment variables
└── hardhat.config.js  # Hardhat configuration
```

## 🛠 Setup & Installation

### Prerequisites
- Node.js 18+
- MetaMask browser extension
- Git

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd ChaiPeelo
```

### 2. Install Dependencies
```bash
# Install smart contract dependencies
npm install

# Install frontend dependencies
cd ChaiPeelo
npm install
cd ..
```

### 3. Environment Setup
Create `.env` file in root directory:
```env
MAINNET_URL=your_rpc_url_here
PRIVATE_KEY=your_private_key_here
```

## 🏗 Development

### Start Local Blockchain
```bash
npm run node
```

### Deploy Contract Locally
```bash
npm run deploy:localhost
```

### Run Frontend
```bash
cd ChaiPeelo
npm run dev
```

Visit `http://localhost:5173`

## 🚀 Deployment

### Frontend Deployment

#### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd ChaiPeelo
vercel
```

#### Option 2: Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

#### Option 3: GitHub Pages
1. Push to GitHub
2. Enable GitHub Pages in repository settings
3. The workflow will auto-deploy on push to main branch

### Smart Contract Deployment

#### Testnet (Recommended first)
```bash
# Deploy to Sepolia
npm run deploy:sepolia
```

#### Mainnet
```bash
# Deploy to Ethereum mainnet
npm run deploy:mainnet
```

## 🔧 Configuration

### Supported Networks
- **Localhost**: Local Hardhat network
- **Sepolia**: Ethereum testnet
- **Mainnet**: Ethereum mainnet
- **Goerli**: Ethereum testnet (deprecated)

### MetaMask Setup
1. Install MetaMask extension
2. Connect to desired network
3. Import account or create new one
4. Get test ETH from faucets for testnets

## 📱 Usage

1. **Connect Wallet**: Click to connect MetaMask
2. **Buy Chai**: Enter name, message, and ETH amount
3. **Send Transaction**: Confirm in MetaMask
4. **View Messages**: See all chai purchases below

## 🔒 Security

- ✅ Environment variables for sensitive data
- ✅ Input validation on smart contract
- ✅ Reentrancy protection
- ✅ Error handling in frontend
- ⚠️ Consider audit before mainnet deployment

## 🧪 Testing

```bash
# Run smart contract tests
npm test

# Test frontend
cd ChaiPeelo
npm run lint
```

## 📄 Smart Contract

The chai contract includes:
- `buyChai(name, message)`: Send ETH and store message
- `getMemos()`: Retrieve all chai purchases
- Owner receives all sent ETH
- Permanent message storage on blockchain

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📋 Roadmap

- [ ] Add tip jar functionality
- [ ] Implement chai NFT rewards
- [ ] Multi-token support
- [ ] Mobile app
- [ ] IPFS image uploads

## 🐛 Troubleshooting

### Common Issues
1. **MetaMask not detected**: Install MetaMask extension
2. **Transaction fails**: Check network and gas fees
3. **Contract not found**: Verify deployment and network

### Support
- Check deployment guide: `DEPLOYMENT.md`
- Review configuration files
- Test on localhost first

## 📜 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- OpenZeppelin for smart contract security
- Hardhat development environment
- React and Vite for frontend
- MetaMask for Web3 integration

---

**Ready for deployment!** ✅ See `DEPLOYMENT.md` for detailed deployment instructions.

*Built with ❤️ and ☕*

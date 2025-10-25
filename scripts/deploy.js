const { ethers } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer] = await ethers.getSigners();
  
  console.log("🚀 Deploying Chai contract...");
  console.log("📋 Deployment account:", deployer.address);
  console.log("💰 Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());
  
  // Get network information
  const network = await ethers.provider.getNetwork();
  console.log("🌐 Network:", network.name, "Chain ID:", network.chainId.toString());

  try {
    const Chai = await ethers.getContractFactory("chai");
    console.log("📄 Contract factory created");
    
    const chai = await Chai.deploy();
    console.log("⏳ Waiting for deployment...");
    
    await chai.waitForDeployment();
    const contractAddress = await chai.getAddress();
    
    console.log("✅ Chai contract deployed to:", contractAddress);
    
    // Get the deployed contract's ABI from artifacts
    const artifactPath = path.join(__dirname, "../artifacts/contracts/chai.sol/chai.json");
    let contractABI;
    
    try {
      const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
      contractABI = artifact.abi;
    } catch (error) {
      console.log("⚠️  Warning: Could not read ABI from artifacts, using fallback ABI");
      contractABI = [
        {
          "inputs": [],
          "stateMutability": "nonpayable",
          "type": "constructor"
        },
        {
          "inputs": [
            {
              "internalType": "string",
              "name": "name",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "message",
              "type": "string"
            }
          ],
          "name": "buyChai",
          "outputs": [],
          "stateMutability": "payable",
          "type": "function"
        },
        {
          "inputs": [],
          "name": "getMemos",
          "outputs": [
            {
              "components": [
                {
                  "internalType": "string",
                  "name": "name",
                  "type": "string"
                },
                {
                  "internalType": "string",
                  "name": "message",
                  "type": "string"
                },
                {
                  "internalType": "uint256",
                  "name": "timestamp",
                  "type": "uint256"
                },
                {
                  "internalType": "address",
                  "name": "from",
                  "type": "address"
                }
              ],
              "internalType": "struct chai.Memo[]",
              "name": "",
              "type": "tuple[]"
            }
          ],
          "stateMutability": "view",
          "type": "function"
        }
      ];
    }
    
    // Save contract info
    const contractInfo = {
      address: contractAddress,
      abi: contractABI,
      network: {
        name: network.name,
        chainId: network.chainId.toString()
      },
      deployedAt: new Date().toISOString(),
      deployer: deployer.address
    };
    
    const configPath = path.join(__dirname, "../ChaiPeelo/src/contract-config.json");
    fs.writeFileSync(configPath, JSON.stringify(contractInfo, null, 2));
    console.log("💾 Contract info saved to ChaiPeelo/src/contract-config.json");
    
    // Also save a backup with timestamp
    const backupPath = path.join(__dirname, `../deployments/chai-${network.name}-${Date.now()}.json`);
    const deploymentDir = path.dirname(backupPath);
    if (!fs.existsSync(deploymentDir)) {
      fs.mkdirSync(deploymentDir, { recursive: true });
    }
    fs.writeFileSync(backupPath, JSON.stringify(contractInfo, null, 2));
    console.log("🗄️  Backup saved to", backupPath);
    
    // Show deployment summary
    console.log("\n📊 Deployment Summary:");
    console.log("======================");
    console.log("Contract Address:", contractAddress);
    console.log("Network:", network.name);
    console.log("Chain ID:", network.chainId.toString());
    console.log("Deployer:", deployer.address);
    console.log("Timestamp:", new Date().toISOString());
    
    // Show next steps
    console.log("\n🎯 Next Steps:");
    console.log("===============");
    console.log("1. Update your frontend environment variables");
    console.log("2. Rebuild your frontend: cd ChaiPeelo && npm run build");
    console.log("3. Deploy your frontend to your hosting platform");
    console.log("4. Test the dApp with the new contract");
    
    if (network.name === "sepolia") {
      console.log(`\n🔍 View on Sepolia Etherscan: https://sepolia.etherscan.io/address/${contractAddress}`);
    } else if (network.chainId === 1n) {
      console.log(`\n🔍 View on Etherscan: https://etherscan.io/address/${contractAddress}`);
    }
    
  } catch (error) {
    console.error("❌ Deployment failed:", error);
    throw error;
  }
}

main()
  .then(() => {
    console.log("🎉 Deployment completed successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Deployment failed:", error);
    process.exit(1);
  });
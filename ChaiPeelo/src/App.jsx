import { useState, useEffect } from 'react'
import { ethers } from "ethers"
import Buy from "./components/Buy.jsx"
import Memos from "./components/Memos.jsx"
import chaiImage from "./assets/chai.js"
import contractConfig from "./contract-config.json"
import './App.css'

function App() {
  const [state, setState] = useState({
    provider: null,
    signer: null,
    contract: null
  })
  const [account, setAccount] = useState('Not connected');
  
  useEffect(() => {
    const connectWallet = async () => {
      // Using contract config from JSON file
      const contractAddress = contractConfig.address;
      const contractABI = contractConfig.abi;
      
      try {
        const { ethereum } = window;
        
        if (!ethereum) {
          alert("Please install MetaMask!");
          return;
        }
        
        const accounts = await ethereum.request({
          method: "eth_requestAccounts"
        });
        
        window.ethereum.on("accountsChanged", () => {
          window.location.reload();
        });
        
        setAccount(accounts[0]);
        
        const provider = new ethers.BrowserProvider(ethereum);
        const signer = await provider.getSigner();
        
        let contract = null;
        if (contractAddress) {
          contract = new ethers.Contract(contractAddress, contractABI, signer);
        }
        
        setState({ provider, signer, contract });
        
      } catch (error) {
        console.error("Error connecting wallet:", error);
      }
    };
    
    connectWallet();
  }, [])
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-container">
          <div className="header-ornaments">
            <div className="ornament"></div>
            <div className="ornament"></div>
            <div className="ornament"></div>
            <div className="ornament"></div>
          </div>
          <h1 className="header-title">Chai Peelo</h1>
          <p className="header-subtitle">Decentralized Chai Shop</p>
          <p className="header-description">Support creators with crypto & leave heartwarming messages</p>
        </div>
        
        <div className="connection-status">
          <div className="connection-text">
            <div className="status-indicator"></div>
            <span>Connected Account: {account}</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        <Buy state={state} />
        <Memos state={state} />
      </main>
      
      <footer className="app-footer">
        <div className="footer-content">
          <p>Built with ❤️ and ☕ using React & Ethereum</p>
          <div className="footer-links">
            <a href="https://github.com/harsh-mishra123" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
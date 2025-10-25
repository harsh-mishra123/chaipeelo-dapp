import { useState } from "react";
import { ethers } from "ethers";

const Buy = ({ state }) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [transactionHash, setTransactionHash] = useState("");

  const buyChai = async (event) => {
    event.preventDefault();
    const { contract } = state;
    const amount = document.querySelector("#amount").value;
    const Name = document.querySelector("#name").value;
    const Message = document.querySelector("#message").value;
    
    try {
      if (!contract) {
        alert("Please connect to MetaMask first!");
        return;
      }

      if (!amount || parseFloat(amount) <= 0) {
        alert("Please enter a valid amount greater than 0!");
        return;
      }

      setLoading(true);
      setTransactionHash("");

      const transaction = await contract.buyChai(Name, Message, {
        value: ethers.parseEther(amount),
        gasLimit: 300000,
      });
      
      setTransactionHash(transaction.hash);
      console.log("Transaction sent:", transaction.hash);
      
      const receipt = await transaction.wait();
      console.log("Transaction confirmed:", receipt.hash);
      
      // Clear form
      setName("");
      setMessage("");
      document.querySelector("#amount").value = "";
      
      // Show success message with transaction hash
      alert(`Thanks for buying chai! 🎉\nTransaction: ${transaction.hash}`);
      
      // Optional: Store transaction locally for quick reference
      const transactions = JSON.parse(localStorage.getItem('chaiTransactions') || '[]');
      transactions.push({
        hash: transaction.hash,
        name: Name,
        message: Message,
        amount: amount,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('chaiTransactions', JSON.stringify(transactions));
      
    } catch (error) {
      console.error("Error buying chai:", error);
      if (error.code === 4001) {
        alert("Transaction cancelled by user.");
      } else if (error.code === -32603) {
        alert("Transaction failed. Please check your balance and try again.");
      } else {
        alert("Transaction failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="buy-container">
      <div className="buy-card">
        <div className="card-header">
          <h2>☕ Buy Me Chai!</h2>
          <p>Support with crypto and leave a message</p>
        </div>
        
        <form onSubmit={buyChai} className="buy-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              <span className="label-icon">👤</span>
              Your Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              disabled={loading}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">
              <span className="label-icon">💬</span>
              Your Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Leave a nice message..."
              required
              disabled={loading}
              className="form-textarea"
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount" className="form-label">
              <span className="label-icon">💰</span>
              Amount (ETH)
            </label>
            <input
              type="number"
              id="amount"
              step="0.001"
              min="0.001"
              placeholder="0.001"
              required
              disabled={loading}
              className="form-input"
            />
          </div>

          <button
            type="submit"
            disabled={!state.contract || loading}
            className={`buy-button ${loading ? 'loading' : ''}`}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Processing...
              </>
            ) : (
              <>
                <span className="button-icon">🚀</span>
                Buy Chai
              </>
            )}
          </button>
        </form>

        {transactionHash && (
          <div className="transaction-info">
            <p className="transaction-label">Transaction Hash:</p>
            <a 
              href={`https://sepolia.etherscan.io/tx/${transactionHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transaction-link"
            >
              {transactionHash.slice(0, 10)}...{transactionHash.slice(-8)}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Buy;
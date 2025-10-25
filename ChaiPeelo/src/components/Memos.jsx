import { useState, useEffect } from "react";

const Memos = ({ state }) => {
  const [memos, setMemos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [transactionHashes, setTransactionHashes] = useState({});

  const { contract } = state;

  useEffect(() => {
    const fetchMemos = async () => {
      try {
        if (contract) {
          setLoading(true);
          
          // Get memos from contract
          const contractMemos = await contract.getMemos();
          
          // Get transaction hashes from localStorage
          const storedTransactions = JSON.parse(localStorage.getItem('chaiTransactions') || '[]');
          
          // Create a mapping of transactions by timestamp and name for matching
          const txMap = {};
          storedTransactions.forEach(tx => {
            const key = `${tx.name}-${tx.message}`.toLowerCase();
            txMap[key] = tx.hash;
          });
          
          // Process memos and try to match with stored transactions
          const processedMemos = contractMemos.map((memo, index) => {
            // Ensure memo properties exist and are valid
            const safeName = memo?.name || '';
            const safeMessage = memo?.message || '';
            const safeFrom = memo?.from || '';
            const safeTimestamp = memo?.timestamp || 0;
            
            const key = `${safeName}-${safeMessage}`.toLowerCase();
            return {
              name: safeName,
              message: safeMessage,
              from: safeFrom,
              timestamp: Number(safeTimestamp),
              id: index,
              transactionHash: txMap[key] || null
            };
          });
          
          setMemos(processedMemos);
          setTransactionHashes(txMap);
        }
      } catch (error) {
        console.error("Error fetching memos:", error);
      } finally {
        setLoading(false);
      }
    };
    
    contract && fetchMemos();
    
    // Set up interval to refresh memos every 30 seconds
    const interval = setInterval(() => {
      contract && fetchMemos();
    }, 30000);
    
    return () => clearInterval(interval);
  }, [contract]);

  const formatAddress = (address) => {
    if (!address || typeof address !== 'string') return 'N/A';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTime = (timestamp) => {
    if (!timestamp || isNaN(timestamp)) return 'N/A';
    return new Date(timestamp * 1000).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      // You could add a toast notification here
      console.log('Copied to clipboard:', text);
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  };

  if (loading && memos.length === 0) {
    return (
      <div className="memos-container">
        <div className="memos-header">
          <h2 className="memos-title">Loading Messages...</h2>
          <div className="spinner" style={{ margin: '2rem auto' }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="memos-container">
      <div className="memos-header">
        <h2 className="memos-title">💬 Chai Messages</h2>
        <p className="memos-subtitle">
          Kind words and support from the community
        </p>
        {memos.length > 0 && (
          <div className="memos-stats">
            <span className="stats-item">
              <span className="stats-icon">📊</span>
              {memos.length} messages
            </span>
            <span className="stats-item">
              <span className="stats-icon">👥</span>
              {new Set(memos.map(m => m.from)).size} supporters
            </span>
          </div>
        )}
      </div>
      
      {memos.length > 0 ? (
        <div className="memos-grid">
          {memos.filter(memo => memo && memo.name && memo.message).map((memo, index) => (
            <div key={index} className="memo-card">
              <div className="memo-header">
                <div className="memo-name">
                  <span className="name-icon">👤</span>
                  {memo.name}
                </div>
                <div className="memo-time">
                  {formatTime(memo.timestamp)}
                </div>
              </div>
              
              <div className="memo-message">
                "{memo.message}"
              </div>
              
              <div className="memo-footer">
                <div className="memo-address-section">
                  <span className="address-label">From:</span>
                  <button
                    className="memo-address"
                    onClick={() => copyToClipboard(memo.from)}
                    title="Click to copy full address"
                  >
                    {formatAddress(memo.from)}
                  </button>
                </div>
                
                {memo.transactionHash && (
                  <div className="transaction-hash-section">
                    <span className="tx-label">TX:</span>
                    <a
                      href={`https://sepolia.etherscan.io/tx/${memo.transactionHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transaction-hash"
                      title="View on Sepolia Etherscan"
                    >
                      {formatAddress(memo.transactionHash)}
                    </a>
                  </div>
                )}
              </div>
              
              <div className="memo-actions">
                <button
                  className="action-btn"
                  onClick={() => copyToClipboard(memo.message)}
                  title="Copy message"
                >
                  📋
                </button>
                <button
                  className="action-btn"
                  onClick={() => copyToClipboard(memo.from)}
                  title="Copy address"
                >
                  📍
                </button>
                {memo.transactionHash && (
                  <button
                    className="action-btn"
                    onClick={() => window.open(`https://sepolia.etherscan.io/tx/${memo.transactionHash}`, '_blank')}
                    title="View transaction on Sepolia"
                  >
                    🔗
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-memos">
          <div className="no-memos-icon">☕</div>
          <div className="no-memos-text">No messages yet</div>
          <div className="no-memos-subtext">
            Be the first to buy chai and leave a message!
          </div>
        </div>
      )}
      
      {loading && memos.length > 0 && (
        <div className="loading-indicator">
          <span className="spinner"></span>
          <span>Refreshing messages...</span>
        </div>
      )}
    </div>
  );
};

export default Memos;
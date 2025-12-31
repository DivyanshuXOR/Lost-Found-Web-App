import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import './MyItems.css';

const MyItems = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({ lostItems: [], foundItems: [], claims: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('lost');

  useEffect(() => {
    fetchMyItems();
  }, []);

  const fetchMyItems = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/api/items/my/items');
      setData(response.data);
    } catch (err) {
      setError('Failed to load your items');
    }
    setLoading(false);
  };

  return (
    <div className="myitems-container">
      <div className="myitems-header">
        <button onClick={() => navigate('/dashboard')} className="back-btn">← Back</button>
        <h1>My Items</h1>
        <p>View your reported items and claims</p>
      </div>

      <div className="tabs">
        <button 
          className={activeTab === 'lost' ? 'active' : ''}
          onClick={() => setActiveTab('lost')}
        >
          Lost Items ({data.lostItems.length})
        </button>
        <button 
          className={activeTab === 'found' ? 'active' : ''}
          onClick={() => setActiveTab('found')}
        >
          Found Items ({data.foundItems.length})
        </button>
        <button 
          className={activeTab === 'claims' ? 'active' : ''}
          onClick={() => setActiveTab('claims')}
        >
          My Claims ({data.claims.length})
        </button>
      </div>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      <div className="content">
        {activeTab === 'lost' && (
          <div className="items-list">
            {data.lostItems.length === 0 ? (
              <div className="no-items">You haven't reported any lost items</div>
            ) : (
              data.lostItems.map(item => (
                <div key={item.id} className="item-row">
                  {item.image && (
                    <img 
                      src={`${process.env.REACT_APP_API_URL}/uploads/${item.image}`} 
                      alt={item.title}
                    />
                  )}
                  <div className="item-details">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="meta">
                      <span className="badge">{item.category}</span>
                      <span className="badge">{item.subcategory}</span>
                      <span className={`status ${item.status}`}>{item.status}</span>
                    </div>
                    <div className="info">
                      <span>📍 {item.location}</span>
                      <span>📅 {new Date(item.date_lost).toLocaleDateString()}</span>
                      <span>👁️ {item.views} views</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'found' && (
          <div className="items-list">
            {data.foundItems.length === 0 ? (
              <div className="no-items">You haven't reported any found items</div>
            ) : (
              data.foundItems.map(item => (
                <div key={item.id} className="item-row">
                  {item.image && (
                    <img 
                      src={`${process.env.REACT_APP_API_URL}/uploads/${item.image}`} 
                      alt={item.title}
                    />
                  )}
                  <div className="item-details">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="meta">
                      <span className="badge">{item.category}</span>
                      <span className="badge">{item.subcategory}</span>
                      <span className={`status ${item.status}`}>{item.status}</span>
                    </div>
                    <div className="info">
                      <span>📍 {item.location}</span>
                      <span>📅 {new Date(item.date_found).toLocaleDateString()}</span>
                      <span>✅ Submitted to department</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'claims' && (
          <div className="items-list">
            {data.claims.length === 0 ? (
              <div className="no-items">You haven't claimed any items</div>
            ) : (
              data.claims.map(claim => (
                <div key={claim.id} className="item-row">
                  {claim.found_item_image && (
                    <img 
                      src={`${process.env.REACT_APP_API_URL}/uploads/${claim.found_item_image}`} 
                      alt={claim.found_item_title}
                    />
                  )}
                  <div className="item-details">
                    <h3>{claim.found_item_title}</h3>
                    <p>{claim.found_item_description}</p>
                    <div className="claim-details">
                      <p><strong>Claimed on:</strong> {new Date(claim.claim_date).toLocaleDateString()}</p>
                      <p><strong>Status:</strong> {claim.collected ? '✅ Collected' : '⏳ Pending Collection'}</p>
                      <p><strong>Collection Info:</strong> Bring your college ID to the Lost & Found department</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyItems;

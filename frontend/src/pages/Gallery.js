import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import './Gallery.css';

const CATEGORIES = ['All', 'Cards', 'Electronics', 'Books', 'Others'];

const Gallery = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, [category]);

  const fetchItems = async () => {
    setLoading(true);
    setError('');
    try {
      const endpoint = category === 'All' 
        ? '/api/items/gallery/all'
        : `/api/items/gallery/${category}`;
      const response = await api.get(endpoint);
      setItems(response.data);
    } catch (err) {
      setError('Failed to load items');
    }
    setLoading(false);
  };

  const handleClaim = (itemId) => {
    navigate(`/claim/${itemId}`);
  };

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <button onClick={() => navigate('/dashboard')} className="back-btn">← Back</button>
        <h1>Items Gallery</h1>
        <p>Browse found items submitted to the Lost & Found department</p>
      </div>

      <div className="category-filter">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={category === cat ? 'active' : ''}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && <div className="loading">Loading items...</div>}
      {error && <div className="error">{error}</div>}

      <div className="items-grid">
        {items.length === 0 && !loading ? (
          <div className="no-items">No items found in this category</div>
        ) : (
          items.map(item => (
            <div key={item.id} className="item-card">
              <div className="item-image">
                {item.image ? (
                  <img 
                    src={`${process.env.REACT_APP_API_URL}/uploads/${item.image}`} 
                    alt={item.title}
                  />
                ) : (
                  <div className="no-image">No Image</div>
                )}
              </div>
              <div className="item-details">
                <h3>{item.title}</h3>
                <div className="item-meta">
                  <span className="badge">{item.category}</span>
                  <span className="badge">{item.subcategory}</span>
                </div>
                <p>{item.description.substring(0, 100)}...</p>
                <div className="item-info">
                  <span>📍 {item.location}</span>
                  <span>📅 {new Date(item.date_found).toLocaleDateString()}</span>
                </div>
                <button onClick={() => handleClaim(item.id)} className="claim-btn">
                  Claim This Item
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Gallery;

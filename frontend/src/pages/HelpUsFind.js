import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import './HelpUsFind.css';

const CATEGORIES = ['All', 'Cards', 'Electronics', 'Books', 'Others'];

const HelpUsFind = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLostItems();
  }, [category]);

  const fetchLostItems = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/api/items/help-us-find', {
        params: category !== 'All' ? { category } : {}
      });
      setItems(response.data);
    } catch (err) {
      setError('Failed to load lost items');
    }
    setLoading(false);
  };

  return (
    <div className="help-container">
      <div className="help-header">
        <button onClick={() => navigate('/dashboard')} className="back-btn">← Back</button>
        <h1>Help Us Find</h1>
        <p>Have you seen any of these lost items? Help your fellow students find their belongings!</p>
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

      {loading && <div className="loading">Loading lost items...</div>}
      {error && <div className="error">{error}</div>}

      <div className="items-grid">
        {items.length === 0 && !loading ? (
          <div className="no-items">No lost items reported in this category</div>
        ) : (
          items.map(item => (
            <div key={item.id} className="lost-item-card">
              {item.image && (
                <div className="item-image">
                  <img 
                    src={`${process.env.REACT_APP_API_URL}/uploads/${item.image}`} 
                    alt={item.title}
                  />
                </div>
              )}
              <div className="item-content">
                <h3>{item.title}</h3>
                <div className="item-meta">
                  <span className="badge">{item.category}</span>
                  <span className="badge">{item.subcategory}</span>
                </div>
                <p>{item.description}</p>
                <div className="item-info">
                  <p>📍 Lost at: {item.location}</p>
                  <p>📅 Date Lost: {new Date(item.date_lost).toLocaleDateString()}</p>
                  <p>👁️ Views: {item.views}</p>
                </div>
                <div className="contact-info">
                  <h4>Contact Owner:</h4>
                  <p>📞 {item.contact_name} - {item.contact_phone}</p>
                </div>
                <button 
                  onClick={() => navigate('/report-found')} 
                  className="report-btn"
                >
                  Found This Item? Report It
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HelpUsFind;

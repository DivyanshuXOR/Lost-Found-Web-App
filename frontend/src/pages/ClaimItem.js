import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import './ClaimItem.css';

const ClaimItem = () => {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    sap_id: '',
    branch: '',
    year: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItem();
    loadUserData();
  }, [itemId]);

  const loadUserData = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setFormData({
      name: user.name || '',
      sap_id: user.sap_id || '',
      branch: user.branch || '',
      year: user.year || '',
      phone: user.phone || ''
    });
  };

  const fetchItem = async () => {
    try {
      const response = await api.get(`/api/items/found/${itemId}`);
      setItem(response.data);
    } catch (err) {
      setError('Failed to load item details');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post(`/api/items/claim/${itemId}`, formData);
      alert('Claim submitted successfully! Please collect the item from the Lost & Found department.');
      navigate('/my-items');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit claim');
    }
    setLoading(false);
  };

  if (!item) {
    return <div className="loading">Loading item details...</div>;
  }

  return (
    <div className="claim-container">
      <div className="claim-box">
        <button onClick={() => navigate('/gallery')} className="back-btn">← Back to Gallery</button>
        
        <h1>Claim Item</h1>

        <div className="item-preview">
          {item.image && (
            <img 
              src={`${process.env.REACT_APP_API_URL}/uploads/${item.image}`} 
              alt={item.title}
            />
          )}
          <div className="item-info">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <div className="meta">
              <span className="badge">{item.category}</span>
              <span className="badge">{item.subcategory}</span>
            </div>
            <div className="details">
              <p>📍 Found at: {item.location}</p>
              <p>📅 Date Found: {new Date(item.date_found).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="claim-form">
          <h3>Provide Your Details to Claim</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>SAP ID *</label>
              <input
                type="text"
                value={formData.sap_id}
                onChange={(e) => setFormData({ ...formData, sap_id: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Branch *</label>
                <input
                  type="text"
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Year *</label>
                <select
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  required
                >
                  <option value="">Select</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            <div className="info-box">
              ℹ️ After submitting, please collect the item from the Lost & Found department with your college ID.
            </div>

            {error && <div className="error">{error}</div>}

            <button type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Claim'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ClaimItem;

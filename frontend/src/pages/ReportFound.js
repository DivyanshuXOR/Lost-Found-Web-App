import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import './ReportItem.css';

const CATEGORIES = {
  'Cards': ['College ID', 'ATM Card', 'Driver\'s License', 'Aadhar Card', 'Other'],
  'Electronics': ['Mobile Phone', 'Laptop', 'Smart Watch', 'Charger', 'Other'],
  'Books': ['Notebooks', 'Books', 'Novel', 'Other'],
  'Others': ['Water Bottle', 'Wallet', 'Bag', 'Other items']
};

const ReportFound = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    subcategory: '',
    location: '',
    date_found: '',
    email: ''
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'category') {
      setFormData({ ...formData, category: value, subcategory: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!image) {
      setError('Image is mandatory for found items');
      return;
    }

    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });
    data.append('image', image);

    try {
      await api.post('/api/items/found', data);
      alert('Found item reported successfully! It will be submitted to the Lost & Found department.');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to report item');
    }
    setLoading(false);
  };

  return (
    <div className="report-container">
      <div className="report-box">
        <button onClick={() => navigate('/dashboard')} className="back-btn">← Back</button>
        <h1>Report Found Item</h1>
        <p className="subtitle">Found something? Help return it to its owner</p>
        <div className="info-box">
          ⚠️ <strong>Important:</strong> Image is mandatory. Please submit the found item to the Lost & Found department.
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Item Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Black Wallet"
              required
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Detailed description of the item"
              rows="4"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                <option value="">Select Category</option>
                {Object.keys(CATEGORIES).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Subcategory *</label>
              <select name="subcategory" value={formData.subcategory} onChange={handleChange} required disabled={!formData.category}>
                <option value="">Select Subcategory</option>
                {formData.category && CATEGORIES[formData.category].map(sub => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Where did you find it? *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Library, Cafeteria"
              required
            />
          </div>

          <div className="form-group">
            <label>Date Found *</label>
            <input
              type="date"
              name="date_found"
              value={formData.date_found}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Your Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Image * (Mandatory)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />
            <small>Clear photo of the found item is required</small>
          </div>

          {error && <div className="error">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Report Found Item'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportFound;

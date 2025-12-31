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

const ReportLost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    subcategory: '',
    location: '',
    date_lost: '',
    contact_name: '',
    contact_phone: '',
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
    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });
    if (image) {
      data.append('image', image);
    }

    try {
      await api.post('/api/items/lost', data);
      alert('Lost item reported successfully!');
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
        <h1>Report Lost Item</h1>
        <p className="subtitle">Provide details about the item you lost</p>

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
            <label>Where did you lose it? *</label>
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
            <label>Date Lost *</label>
            <input
              type="date"
              name="date_lost"
              value={formData.date_lost}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Contact Name *</label>
              <input
                type="text"
                name="contact_name"
                value={formData.contact_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Contact Phone *</label>
              <input
                type="tel"
                name="contact_phone"
                value={formData.contact_phone}
                onChange={handleChange}
                required
              />
            </div>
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
            <label>Image (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
            <small>Upload an image if you have one</small>
          </div>

          {error && <div className="error">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Report Lost Item'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportLost;

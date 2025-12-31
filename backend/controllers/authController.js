import db from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Register/Login with any email
export const login = async (req, res) => {
  try {
    const { email, password, name, phone, sap_id, branch, year } = req.body;

    // Validate email format
    if (!email || !email.includes('@')) {
      return res.status(400).json({ message: 'Please enter a valid email address' });
    }

    // Check if user exists
    let user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

    if (!user) {
      // Register new user - only email needed
      const defaultName = email.split('@')[0];
      const hashedPassword = await bcrypt.hash('default123', 10);
      
      const result = db.prepare(`
        INSERT INTO users (email, password, name, phone, sap_id, branch, year)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(email, hashedPassword, defaultName, '', '', '', '');

      user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
    }
    // Existing user or newly created - no password check needed

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        sap_id: user.sap_id,
        branch: user.branch,
        year: user.year
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user profile
export const getProfile = async (req, res) => {
  try {
    const user = db.prepare('SELECT id, email, name, phone, sap_id, branch, year FROM users WHERE id = ?')
      .get(req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

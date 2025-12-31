import db from '../config/database.js';

// REPORT LOST ITEM
export const reportLostItem = async (req, res) => {
  try {
    const { title, description, category, subcategory, location, date_lost, contact_name, contact_phone, email } = req.body;
    let image = null;

    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    }
    
    if (!email || !email.includes('@')) {
      return res.status(400).json({ message: 'Valid email is required' });
    }

    const result = db.prepare(`
      INSERT INTO lost_items (title, description, category, subcategory, location, date_lost, image, contact_name, contact_phone, email)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(title, description, category, subcategory, location, date_lost, image, contact_name, contact_phone, email);

    const newItem = db.prepare('SELECT * FROM lost_items WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json({ message: 'Lost item reported successfully', item: newItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// REPORT FOUND ITEM (IMAGE MANDATORY)
export const reportFoundItem = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image is mandatory for found items' });
    }

    const { title, description, category, subcategory, location, date_found, email } = req.body;
    const image = req.file.filename;
    
    if (!email || !email.includes('@')) {
      return res.status(400).json({ message: 'Valid email is required' });
    }

    const result = db.prepare(`
      INSERT INTO found_items (title, description, category, subcategory, location, date_found, image, submitted_to_dept, email)
      VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
    `).run(title, description, category, subcategory, location, date_found, image, email);

    const newItem = db.prepare('SELECT * FROM found_items WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json({ 
      message: 'Found item reported successfully. Please submit it to Lost & Found Department.', 
      item: newItem 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ITEMS GALLERY - Get found items by category
export const getFoundItemsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    
    let query = 'SELECT * FROM found_items WHERE status = "unclaimed"';
    const params = [];

    if (category && category !== 'all') {
      query += ' AND category = ?';
      params.push(category);
    }

    query += ' ORDER BY created_at DESC';

    const items = db.prepare(query).all(...params);
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CLAIM ITEM - Store claim details and move to collected_items
export const claimItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { name, sap_id, branch, year, phone } = req.body;

    // Check if item exists and is unclaimed
    const item = db.prepare('SELECT * FROM found_items WHERE id = ? AND status = "unclaimed"').get(itemId);
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found or already claimed' });
    }

    // Create claim record
    const result = db.prepare(`
      INSERT INTO collected_items (found_item_id, claimer_id, claimer_name, claimer_sap_id, claimer_branch, claimer_year, claimer_phone)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(itemId, req.user.id, name, sap_id, branch, year, phone);

    // Update found item status
    db.prepare('UPDATE found_items SET status = ? WHERE id = ?').run('claimed', itemId);

    res.json({ 
      message: 'Item claimed successfully! Please visit Lost & Found Department to collect it.',
      claimId: result.lastInsertRowid
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// HELP US FIND - Get lost items
export const getLostItems = async (req, res) => {
  try {
    const { category } = req.query;
    
    let query = 'SELECT * FROM lost_items WHERE status = "active"';
    const params = [];

    if (category && category !== 'all') {
      query += ' AND category = ?';
      params.push(category);
    }

    query += ' ORDER BY created_at DESC';

    const items = db.prepare(query).all(...params);
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get item details
export const getItemById = async (req, res) => {
  try {
    const { id, type } = req.params;
    
    const table = type === 'lost' ? 'lost_items' : 'found_items';
    const item = db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Increment views
    db.prepare(`UPDATE ${table} SET views = views + 1 WHERE id = ?`).run(id);

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's reported items
export const getMyItems = async (req, res) => {
  try {
    const lostItems = db.prepare('SELECT * FROM lost_items WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    const foundItems = db.prepare('SELECT * FROM found_items WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    const claims = db.prepare(`
      SELECT c.*, f.title, f.category, f.image 
      FROM collected_items c 
      JOIN found_items f ON c.found_item_id = f.id 
      WHERE c.claimer_id = ? 
      ORDER BY c.claim_date DESC
    `).all(req.user.id);

    res.json({ lostItems, foundItems, claims });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import express from 'express';
import { 
  reportLostItem, 
  reportFoundItem, 
  getFoundItemsByCategory,
  getLostItems,
  claimItem,
  getItemById,
  getMyItems
} from '../controllers/itemController.js';
import { auth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Report Lost Item (image optional) - no auth required
router.post('/lost', upload.single('image'), reportLostItem);

// Report Found Item (image mandatory) - no auth required
router.post('/found', upload.single('image'), reportFoundItem);

// Items Gallery - Get found items
router.get('/gallery/:category', auth, getFoundItemsByCategory);

// Help Us Find - Get lost items
router.get('/help-us-find', auth, getLostItems);

// Claim an item
router.post('/claim/:itemId', auth, claimItem);

// Get item details
router.get('/:type/:id', auth, getItemById);

// Get my items
router.get('/my/items', auth, getMyItems);

export default router;

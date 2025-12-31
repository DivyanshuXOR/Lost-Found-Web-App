# Campus Lost & Found - Project Structure

```
campus-lost-found/
│
├── backend/                          # Backend Node.js/Express server
│   ├── config/
│   │   └── database.js              # SQLite database setup with 4 tables
│   ├── controllers/
│   │   ├── authController.js        # Login, registration, profile
│   │   └── itemController.js        # All item operations (7 functions)
│   ├── middleware/
│   │   ├── auth.js                  # JWT authentication middleware
│   │   └── upload.js                # Multer file upload configuration
│   ├── routes/
│   │   ├── authRoutes.js            # Authentication routes
│   │   └── itemRoutes.js            # Item management routes
│   ├── uploads/                     # Uploaded images stored here
│   ├── .env                         # Environment variables
│   ├── package.json                 # Backend dependencies
│   ├── server.js                    # Express server setup
│   └── campus_lost_found.db        # SQLite database (auto-generated)
│
├── frontend/                        # React frontend application
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── src/
│   │   ├── pages/                   # All page components
│   │   │   ├── Login.js            # Login & registration page
│   │   │   ├── Login.css
│   │   │   ├── Dashboard.js        # Main dashboard with 5 options
│   │   │   ├── Dashboard.css
│   │   │   ├── ReportLost.js       # Report lost item form
│   │   │   ├── ReportFound.js      # Report found item form (image mandatory)
│   │   │   ├── ReportItem.css      # Shared styles for report forms
│   │   │   ├── Gallery.js          # Browse found items by category
│   │   │   ├── Gallery.css
│   │   │   ├── ClaimItem.js        # Claim item with full details
│   │   │   ├── ClaimItem.css
│   │   │   ├── HelpUsFind.js       # View lost items, help others
│   │   │   ├── HelpUsFind.css
│   │   │   ├── MyItems.js          # User's items and claims
│   │   │   └── MyItems.css
│   │   ├── components/              # Reusable components (if needed)
│   │   ├── api.js                   # Axios instance with JWT interceptor
│   │   ├── App.js                   # Main app with routing
│   │   ├── App.css                  # Global styles
│   │   ├── index.js                 # React entry point
│   │   └── index.css                # Base CSS
│   ├── .env                         # Frontend environment variables
│   └── package.json                 # Frontend dependencies
│
├── package.json                     # Root package.json with scripts
├── README.md                        # Complete documentation
└── TESTING.md                       # Testing guide

```

## Key Files Explained

### Backend

#### `config/database.js`
- SQLite database connection
- Creates 4 tables: users, lost_items, found_items, collected_items
- Foreign key relationships
- Auto-initialization on server start

#### `controllers/authController.js`
- `login()`: Validates college email, registers new users or authenticates existing
- `getProfile()`: Returns user details

#### `controllers/itemController.js`
- `reportLostItem()`: Report lost item (image optional)
- `reportFoundItem()`: Report found item (**image mandatory**)
- `getFoundItemsByCategory()`: Items gallery
- `claimItem()`: Claim item with SAP ID, branch, year
- `getLostItems()`: Help Us Find page
- `getItemById()`: Get item details
- `getMyItems()`: User's items and claims

#### `middleware/auth.js`
- JWT token verification
- Extracts user from token
- Protects routes

#### `middleware/upload.js`
- Multer configuration
- 5MB max file size
- Image formats only (JPEG, PNG, GIF)
- Unique filenames with timestamp

#### `server.js`
- Express app setup
- CORS enabled
- Routes mounting
- Static file serving for uploads
- Error handling

### Frontend

#### `pages/Login.js`
- College email validation
- Two-step login/registration
- Auto-fills user data on claim
- JWT token storage

#### `pages/Dashboard.js`
- 5 main options as cards
- Welcome message with user name
- Logout functionality
- Navigation to all features

#### `pages/ReportLost.js`
- Form with category/subcategory
- Image upload (optional)
- Contact information
- Date and location

#### `pages/ReportFound.js`
- Form with category/subcategory
- **Image upload (mandatory)**
- Warning about mandatory image
- Auto-submits to department
- Date and location

#### `pages/Gallery.js`
- Category filtering
- Grid layout of found items
- Only unclaimed items
- Claim button on each card
- Image preview

#### `pages/ClaimItem.js`
- Item details preview
- Claim form with SAP ID, branch, year
- Pre-filled with user data
- Collection instructions

#### `pages/HelpUsFind.js`
- Lost items display
- Contact information visible
- Category filtering
- "Found This?" redirect to report

#### `pages/MyItems.js`
- 3 tabs: Lost, Found, Claims
- Status tracking
- View counts
- Collection status

#### `api.js`
- Axios instance with base URL
- JWT token interceptor
- Automatic token attachment

#### `App.js`
- React Router setup
- Protected routes
- Route definitions for all pages

## Database Schema

### users
```sql
id INTEGER PRIMARY KEY
email TEXT UNIQUE NOT NULL
password TEXT NOT NULL (hashed with bcrypt)
name TEXT NOT NULL
phone TEXT NOT NULL
sap_id TEXT NOT NULL
branch TEXT NOT NULL
year TEXT NOT NULL
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
```

### lost_items
```sql
id INTEGER PRIMARY KEY
user_id INTEGER (FK to users)
title TEXT NOT NULL
description TEXT NOT NULL
category TEXT NOT NULL
subcategory TEXT NOT NULL
location TEXT NOT NULL
date_lost DATE NOT NULL
image TEXT (optional)
contact_name TEXT NOT NULL
contact_phone TEXT NOT NULL
status TEXT DEFAULT 'active' (active/found/closed)
views INTEGER DEFAULT 0
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
```

### found_items
```sql
id INTEGER PRIMARY KEY
user_id INTEGER (FK to users)
title TEXT NOT NULL
description TEXT NOT NULL
category TEXT NOT NULL
subcategory TEXT NOT NULL
location TEXT NOT NULL
date_found DATE NOT NULL
image TEXT NOT NULL (mandatory!)
submitted_to_dept BOOLEAN DEFAULT 1
status TEXT DEFAULT 'unclaimed' (unclaimed/claimed/collected)
views INTEGER DEFAULT 0
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
```

### collected_items
```sql
id INTEGER PRIMARY KEY
found_item_id INTEGER (FK to found_items)
claimer_id INTEGER (FK to users)
claimer_name TEXT NOT NULL
claimer_sap_id TEXT NOT NULL
claimer_branch TEXT NOT NULL
claimer_year TEXT NOT NULL
claimer_phone TEXT NOT NULL
claim_date DATETIME DEFAULT CURRENT_TIMESTAMP
collected BOOLEAN DEFAULT 0
```

## API Routes

### Authentication
- `POST /api/auth/login` - Login/Register
- `GET /api/auth/profile` - Get profile (protected)

### Items
- `POST /api/items/lost` - Report lost (protected)
- `POST /api/items/found` - Report found (protected)
- `GET /api/items/gallery/:category` - Gallery (protected)
- `GET /api/items/help-us-find` - Lost items (protected)
- `POST /api/items/claim/:itemId` - Claim item (protected)
- `GET /api/items/:type/:id` - Item details (protected)
- `GET /api/items/my/items` - My items (protected)

## Scripts

### Root Level
- `npm start` - Start backend server
- `npm run dev` - Start backend with nodemon
- `npm run client` - Start frontend
- `npm run install-all` - Install all dependencies

### Backend
- `npm start` - Start server (node)
- `npm run dev` - Start with nodemon

### Frontend
- `npm start` - Start React dev server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from CRA

## Dependencies

### Backend
- express - Web framework
- better-sqlite3 - SQLite database
- multer - File uploads
- cors - Cross-origin requests
- dotenv - Environment variables
- express-validator - Input validation
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- nodemon - Auto-reload (dev)

### Frontend
- react - UI library
- react-dom - React rendering
- react-router-dom - Routing
- axios - HTTP client
- react-scripts - CRA tooling

## Ports
- Backend: 5000
- Frontend: 3000

## Environment Variables

### Backend (.env)
```
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

## Key Features Implementation

1. **College Email Validation**: `email.endsWith('@college.edu')` in authController
2. **Image Mandatory for Found**: `if (!req.file)` check in reportFoundItem
3. **JWT Authentication**: Middleware on all protected routes
4. **Category System**: Predefined in frontend, validated in backend
5. **Claim Tracking**: Separate collected_items table
6. **Department Workflow**: submitted_to_dept flag
7. **View Counter**: Incremented in getItemById
8. **Status Management**: active/found/closed for lost, unclaimed/claimed for found

## File Sizes
- Total Backend: ~50KB (excluding node_modules)
- Total Frontend: ~100KB (excluding node_modules, build)
- Database: Grows with data, initially ~20KB

## Development Time
- Backend: 7 files created
- Frontend: 18 files created
- Total: ~1500 lines of code

Built with ❤️ for college campuses

# Campus Lost & Found Web Application

A complete Lost & Found system for college campuses with authentication, item reporting, and claim tracking.

## Features

### 🔐 Authentication
- College email validation (must end with @college.edu)
- Auto-registration on first login
- JWT-based authentication
- User profile with SAP ID, branch, year

### 📋 Report Lost Item
- Report items you've lost
- Image upload (optional)
- Category & subcategory selection
- Location and date tracking
- Contact information
- View count tracking

### 🔍 Report Found Item
- Report items you've found
- **Image upload is mandatory**
- Auto-submission to Lost & Found department
- Category & subcategory selection
- Location and date tracking

### 🖼️ Items Gallery
- Browse found items by category
- View unclaimed items only
- Detailed item information
- Claim items with full verification

### 🆘 Help Us Find
- View lost items reported by others
- Contact information for item owners
- Report if you find someone's lost item
- Filter by category

### 📦 My Items
- View your reported lost items
- View your reported found items
- Track your claims
- Collection status tracking

## Categories

1. **Cards**
   - College ID
   - ATM Card
   - Driver's License
   - Aadhar Card
   - Other

2. **Electronics**
   - Mobile Phone
   - Laptop
   - Smart Watch
   - Charger
   - Other

3. **Books**
   - Notebooks
   - Books
   - Novel
   - Other

4. **Others**
   - Water Bottle
   - Wallet
   - Bag
   - Other items

## Tech Stack

### Backend
- Node.js with Express
- SQLite (better-sqlite3)
- JWT authentication with bcryptjs
- Multer for file uploads
- Express-validator for validation

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- CSS for styling

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   cd campus-lost-found
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   Or manually:
   ```bash
   # Root
   npm install
   
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Configure Environment Variables**
   
   Backend `.env` is already configured with:
   ```
   PORT=5000
   JWT_SECRET=your-secret-key-change-in-production
   NODE_ENV=development
   ```
   
   Frontend `.env` is already configured with:
   ```
   REACT_APP_API_URL=http://localhost:5000
   ```
   
   **Important:** Change `JWT_SECRET` in production!

4. **Start the Backend Server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

5. **Start the Frontend (in a new terminal)**
   ```bash
   npm run client
   ```
   Frontend will run on `http://localhost:3000`

## Database Schema

### Users Table
- id, email (unique), password (hashed), name, phone, sap_id, branch, year, created_at

### Lost Items Table
- id, user_id, title, description, category, subcategory, location, date_lost, image (optional), contact_name, contact_phone, status, views, created_at

### Found Items Table
- id, user_id, title, description, category, subcategory, location, date_found, image (required), submitted_to_dept, status, views, created_at

### Collected Items Table
- id, found_item_id, claimer_id, claimer_name, claimer_sap_id, claimer_branch, claimer_year, claimer_phone, claim_date, collected

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login/Register with college email
- `GET /api/auth/profile` - Get user profile (protected)

### Items
- `POST /api/items/lost` - Report lost item (protected)
- `POST /api/items/found` - Report found item (protected, image mandatory)
- `GET /api/items/gallery/:category` - Get found items by category (protected)
- `GET /api/items/help-us-find` - Get lost items (protected)
- `POST /api/items/claim/:itemId` - Claim an item (protected)
- `GET /api/items/:type/:id` - Get item details (protected)
- `GET /api/items/my/items` - Get user's items and claims (protected)

## Usage Flow

1. **Login**
   - Enter college email (@college.edu)
   - If new user, complete registration
   - If existing user, enter password

2. **Dashboard**
   - Choose from 5 options:
     - Report Lost Item
     - Report Found Item
     - Items Gallery
     - Help Us Find
     - My Items

3. **Report Lost Item**
   - Fill item details
   - Upload image (optional)
   - Provide contact information
   - Submit to database

4. **Report Found Item**
   - Fill item details
   - **Upload image (mandatory)**
   - Submit - item goes to department
   - Item appears in gallery

5. **Items Gallery**
   - Browse by category
   - View unclaimed items
   - Click "Claim This Item"
   - Fill claim form with SAP ID, branch, year
   - Submit claim
   - Collect from department with college ID

6. **Help Us Find**
   - View lost items
   - See owner's contact info
   - Help them find their items

## File Upload

- Maximum file size: 5MB
- Allowed formats: JPEG, JPG, PNG, GIF
- Files stored in `backend/uploads/`
- Unique filenames with timestamp

## Security Features

- JWT token authentication
- Password hashing with bcrypt
- College email validation
- Protected routes
- File type validation
- File size limits

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm start  # React hot reload enabled
```

## Production Deployment

1. Change `JWT_SECRET` in backend `.env`
2. Update `REACT_APP_API_URL` in frontend `.env` to production URL
3. Build frontend:
   ```bash
   cd frontend
   npm run build
   ```
4. Serve static files from backend or deploy separately
5. Use production database instead of SQLite
6. Set up proper CORS configuration
7. Use HTTPS
8. Set up proper file upload limits

## Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify all dependencies are installed
- Check `.env` file exists

### Frontend won't connect to backend
- Verify backend is running on port 5000
- Check CORS is enabled
- Verify `.env` has correct API URL

### Image upload fails
- Check file size (max 5MB)
- Verify file format (JPEG, PNG, GIF)
- Ensure `uploads/` folder has write permissions

### Login fails
- Verify email ends with @college.edu
- Check database connection
- Verify JWT_SECRET is set

## License

MIT

## Support

For issues and questions, please create an issue in the repository.

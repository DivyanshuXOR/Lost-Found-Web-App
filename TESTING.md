# Testing Guide - Campus Lost & Found

## Quick Start

1. **Backend Server:** http://localhost:5000
2. **Frontend App:** http://localhost:3000

Both servers should be running. If not:
- Backend: `cd backend && npm start`
- Frontend: `cd frontend && npm start`

## Test Scenarios

### 1. User Registration & Login

#### Test New User Registration
1. Open http://localhost:3000
2. Enter email: `student@college.edu`
3. Click "Continue"
4. You'll see registration form
5. Fill in:
   - Full Name: John Doe
   - SAP ID: 12345678
   - Branch: Computer Science
   - Year: 3rd Year
   - Phone: 9876543210
   - Password: password123 (min 6 characters)
6. Click "Register"
7. Should redirect to Dashboard

#### Test Existing User Login
1. Logout and return to login page
2. Enter same email: `student@college.edu`
3. Enter password: `password123`
4. Click "Continue" then "Login"
5. Should redirect to Dashboard

#### Test Email Validation
1. Try email: `test@gmail.com` (not college.edu)
2. Should show error: "Please use your college email"

---

### 2. Report Lost Item

1. From Dashboard, click "Report Lost Item"
2. Fill form:
   - Title: Black Wallet
   - Description: Black leather wallet with 2 credit cards
   - Category: Others
   - Subcategory: Wallet
   - Location: Library 2nd Floor
   - Date Lost: Select yesterday's date
   - Contact Name: Your name
   - Contact Phone: Your phone
   - Image: Upload (optional)
3. Click "Report Lost Item"
4. Should show success alert
5. Should redirect to Dashboard

**Verify:**
- Go to "Help Us Find" - item should appear
- Go to "My Items" > "Lost Items" tab - item should be listed

---

### 3. Report Found Item

#### Test with Image (Success)
1. From Dashboard, click "Report Found Item"
2. Notice yellow warning: "Image is mandatory"
3. Fill form:
   - Title: iPhone 13
   - Description: Black iPhone 13 with cracked screen
   - Category: Electronics
   - Subcategory: Mobile Phone
   - Location: Cafeteria
   - Date Found: Select today's date
   - Image: **Upload an image (REQUIRED)**
4. Click "Report Found Item"
5. Should show success alert with department message
6. Should redirect to Dashboard

#### Test without Image (Should Fail)
1. Click "Report Found Item"
2. Fill all fields EXCEPT image
3. Try to submit
4. Should show error: "Image is mandatory for found items"

**Verify:**
- Go to "Items Gallery" - item should appear
- Go to "My Items" > "Found Items" tab - item should be listed
- Status should show "submitted to department"

---

### 4. Items Gallery

1. From Dashboard, click "Items Gallery"
2. Should see category filters: All, Cards, Electronics, Books, Others
3. Click "Electronics" - should filter to only electronics
4. Click "All" - should show all items
5. Each item card should show:
   - Image (mandatory for found items)
   - Title
   - Category badges
   - Description (truncated)
   - Location and date
   - "Claim This Item" button

**Test No Items:**
1. Filter by a category with no items
2. Should show: "No items found in this category"

---

### 5. Claim Item

1. From Items Gallery, click "Claim This Item" on any item
2. Should show item preview with:
   - Image
   - Full description
   - Category and subcategory
   - Location and date found
3. Claim form should be pre-filled with your profile data
4. Verify/update:
   - Name
   - SAP ID
   - Branch
   - Year
   - Phone
5. Click "Submit Claim"
6. Should show success alert
7. Should redirect to "My Items"

**Verify:**
- Go to "My Items" > "My Claims" tab
- Should see the claimed item
- Status should show "Pending Collection"
- Should show collection instructions

**Test Already Claimed:**
1. Try to claim the same item again (go back to gallery)
2. The item should NOT appear in gallery (already claimed)

---

### 6. Help Us Find

1. From Dashboard, click "Help Us Find"
2. Should see all active lost items
3. Each card should show:
   - Image (if uploaded)
   - Title and description
   - Category badges
   - Location and date lost
   - Contact information (owner's name and phone)
   - View count
4. Click category filters to filter items
5. Click "Found This Item? Report It"
6. Should redirect to "Report Found Item" page

**Purpose:** This helps students see what others have lost and contact them if they find it

---

### 7. My Items

1. From Dashboard, click "My Items"
2. Should see 3 tabs:
   - Lost Items (items you reported as lost)
   - Found Items (items you reported as found)
   - My Claims (items you claimed from gallery)

#### Lost Items Tab
- Should show your reported lost items
- Status: active/found/closed
- View count
- Each item shows: image, description, location, date

#### Found Items Tab
- Should show items you reported as found
- Status: unclaimed/claimed/collected
- Shows "Submitted to department" indicator
- Each item shows: image, description, location, date

#### My Claims Tab
- Should show items you claimed
- Shows claimed date
- Collection status (Pending/Collected)
- Shows collection instructions
- Each claim shows the found item details

---

## Test Data Examples

### Test User 1
- Email: `alice@college.edu`
- Name: Alice Smith
- SAP ID: 11111111
- Branch: Electronics Engineering
- Year: 2
- Phone: 9876543210
- Password: alice123

### Test User 2
- Email: `bob@college.edu`
- Name: Bob Johnson
- SAP ID: 22222222
- Branch: Mechanical Engineering
- Year: 3
- Phone: 9876543211
- Password: bob12345

### Test Items to Report

#### Lost Items:
1. **Wallet**
   - Category: Others > Wallet
   - Location: Library
   - Description: Brown leather wallet

2. **College ID**
   - Category: Cards > College ID
   - Location: Classroom A101
   - Description: ID Card with photo

3. **Laptop**
   - Category: Electronics > Laptop
   - Location: Computer Lab
   - Description: Dell Inspiron 15

#### Found Items (remember: IMAGE MANDATORY):
1. **Phone Charger**
   - Category: Electronics > Charger
   - Location: Cafeteria
   - Description: White iPhone charger

2. **Notebook**
   - Category: Books > Notebooks
   - Location: Lecture Hall 3
   - Description: Blue spiral notebook

---

## Expected Behaviors

### ✅ Should Work:
- College email login (@college.edu)
- New user auto-registration
- Lost item with optional image
- Found item with mandatory image
- Gallery filtering by category
- Claiming unclaimed items
- Viewing own items
- Contact info in Help Us Find

### ❌ Should Fail:
- Non-college email (gmail, yahoo, etc.)
- Found item without image
- Claiming already claimed items
- Password less than 6 characters
- Empty required fields

---

## Database Verification

To check database directly:
```bash
cd backend
sqlite3 campus_lost_found.db

# View all users
SELECT * FROM users;

# View lost items
SELECT * FROM lost_items;

# View found items
SELECT * FROM found_items;

# View claims
SELECT * FROM collected_items;

# Exit
.quit
```

---

## Common Issues & Solutions

### 1. "Failed to fetch" error
- **Cause:** Backend not running
- **Solution:** Start backend server (npm start in backend folder)

### 2. Login redirects back to login
- **Cause:** JWT token issue
- **Solution:** Check JWT_SECRET in .env, clear localStorage

### 3. Image upload fails
- **Cause:** File too large or wrong format
- **Solution:** Use images < 5MB, JPEG/PNG/GIF only

### 4. Item not showing in gallery
- **Cause:** Item already claimed
- **Solution:** Only unclaimed items show in gallery. Check "My Items"

### 5. Can't see other users' items
- **Cause:** Need multiple user accounts
- **Solution:** Logout and create another test user

---

## Testing Checklist

- [ ] User registration with college email
- [ ] User login with existing account
- [ ] Email validation rejects non-college emails
- [ ] Report lost item (image optional)
- [ ] Report found item (image mandatory)
- [ ] Found item fails without image
- [ ] Gallery shows unclaimed items
- [ ] Gallery filters by category
- [ ] Claim item with full details
- [ ] Claimed item removed from gallery
- [ ] Help Us Find shows lost items
- [ ] Contact info visible in Help Us Find
- [ ] My Items shows lost/found/claims
- [ ] Logout and re-login works
- [ ] Token persists across page refresh

---

## Success Metrics

After testing, you should have:
1. ✅ 2+ registered users
2. ✅ 3+ lost items reported
3. ✅ 3+ found items reported (all with images)
4. ✅ 2+ items claimed
5. ✅ All pages accessible and functional
6. ✅ No console errors (warnings are OK)
7. ✅ Data persists after refresh

---

## Next Steps After Testing

1. **Customize Email Domain**
   - Change `@college.edu` to your actual college domain
   - Update in backend/controllers/authController.js

2. **Update JWT Secret**
   - Change JWT_SECRET in backend/.env
   - Use a strong random string in production

3. **Add More Features** (Optional)
   - Email notifications
   - Search functionality
   - Admin dashboard
   - QR codes for items
   - Statistics page

4. **Deploy**
   - Deploy backend to Heroku/Railway
   - Deploy frontend to Vercel/Netlify
   - Update CORS settings
   - Use production database

---

## Support

If something doesn't work:
1. Check both servers are running
2. Check browser console for errors (F12)
3. Check backend terminal for errors
4. Verify .env files are correct
5. Clear browser cache and localStorage
6. Restart both servers

Happy Testing! 🎉

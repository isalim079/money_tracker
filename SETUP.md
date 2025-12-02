# 🚀 Money Tracker - Complete Setup Guide

This guide will help you set up and run the complete Money Tracker application with backend and frontend integration.

## 📋 Prerequisites

- Node.js (v16+)
- MongoDB (running locally or MongoDB Atlas)
- Android Studio / Xcode (for mobile development)
- Expo CLI

## 🔧 Part 1: Server Setup

### 1. Navigate to Server Directory
```bash
cd server
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
The `.env` file is already configured with MongoDB Atlas. If you want to use local MongoDB:
```env
MONGODB_URI=mongodb://localhost:27017/expense-tracker
```

### 4. Build the Server
```bash
npm run build
```

### 5. Create Your First User
```bash
npm run create-user
```

Example:
- Username: `demo`
- Password: `demo123`
- Email: (optional)

### 6. Seed Default Categories
```bash
npm run seed-categories
```
Enter the username you just created (`demo`)

### 7. Start the Server
```bash
npm run dev
```

Server will start on `http://localhost:5000`

✅ **Server is ready!**

---

## 📱 Part 2: Mobile App Setup

### 1. Navigate to Mobile App Directory
```bash
cd ../money_tracker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure API URL

Open `.env` file and set the API URL based on your setup:

**For iOS Simulator:**
```env
API_BASE_URL=http://localhost:5000/api
```

**For Android Emulator:**
```env
API_BASE_URL=http://10.0.2.2:5000/api
```

**For Real Device or Expo Go:**
```env
API_BASE_URL=http://YOUR_COMPUTER_IP:5000/api
```

To find your computer's IP:
- **Windows**: `ipconfig` (look for IPv4 Address)
- **Mac/Linux**: `ifconfig | grep "inet "` (not 127.0.0.1)

### 4. Update API Service

Edit `services/api.ts` and update the base URL:

```typescript
const API_BASE_URL = 'http://YOUR_IP_HERE:5000/api';
```

### 5. Start the App

**For Expo Go:**
```bash
npm start
```

**For Android:**
```bash
npm run android
```

**For iOS:**
```bash
npm run ios
```

---

## 🎯 Testing the Integration

### 1. Login Screen
- App should start and show the beautiful login screen
- Enter your credentials (username: `demo`, password: `demo123`)
- Click Login

### 2. Dashboard
- After successful login, you'll see the Monthly Dashboard
- Toggle between light/dark mode using the sun/moon icon
- Logout using the logout icon

### 3. Add Expense
- Click the "Add" tab
- Enter amount, description, select category
- Click "Add Expense"
- Should see success modal

### 4. View Expenses
- Go to "Monthly" tab
- See your expenses organized by category
- Delete expenses by clicking the trash icon

### 5. Manage Categories
- Go to "Categories" tab
- See all categories
- Add new category with custom icon and color
- Delete categories

### 6. Yearly Overview
- Go to "Yearly" tab
- See yearly spending breakdown
- Monthly chart
- Top categories

---

## 🔍 Troubleshooting

### Server Issues

**MongoDB Connection Error:**
```bash
# Check if MongoDB is running
# For local MongoDB:
mongod

# Or check if MongoDB service is running
net start MongoDB  # Windows
```

**Port Already in Use:**
```bash
# Change PORT in server/.env
PORT=5001
```

### Mobile App Issues

**Cannot Connect to Server:**
1. Check if server is running (`npm run dev` in server folder)
2. Verify API_BASE_URL in `services/api.ts`
3. Make sure your phone/emulator can reach your computer
4. Disable firewall temporarily for testing

**Login Fails:**
1. Make sure you created a user (`npm run create-user`)
2. Check server logs for errors
3. Verify MongoDB is connected

**White Screen / App Crashes:**
```bash
# Clear Metro cache
npx expo start --clear

# Or
npx react-native start --reset-cache
```

**Categories Not Loading:**
1. Run `npm run seed-categories` in server folder
2. Make sure you're logged in with correct user

---

## 🎨 Features Implemented

### ✅ Authentication
- Beautiful login screen
- Token-based authentication
- Auto-login on app restart
- Logout functionality
- Secure token storage

### ✅ Theme System
- Dark mode (default)
- Light mode
- Theme toggle in header
- Persistent theme selection
- All screens themed

### ✅ Expense Management
- Add expenses with amount, description, category, date
- View monthly expenses
- View yearly overview
- Category-wise breakdown
- Delete expenses
- Real-time sync with server

### ✅ Category Management
- Create custom categories
- Choose icon and color
- Edit categories
- Delete categories
- Server-side persistence

### ✅ Analytics
- Monthly dashboard with charts
- Yearly overview with monthly breakdown
- Category statistics
- Transaction counts
- Recent transactions

---

## 📊 API Endpoints Being Used

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Expenses
- `POST /api/expenses` - Create expense
- `GET /api/expenses` - Get all expenses
- `DELETE /api/expenses/:id` - Delete expense

### Categories
- `POST /api/categories` - Create category
- `GET /api/categories` - Get all categories
- `DELETE /api/categories/:id` - Delete category

### Analytics (Ready to use)
- `GET /api/analytics/monthly` - Monthly analytics
- `GET /api/analytics/yearly` - Yearly analytics
- `GET /api/analytics/dashboard` - Dashboard summary

---

## 🔐 Security Features

1. **JWT Authentication**: All API requests require valid token
2. **Secure Storage**: Tokens stored in device's secure storage
3. **Auto Logout**: Invalid/expired tokens automatically log user out
4. **Password Hashing**: Passwords hashed with bcrypt on server
5. **HTTPS Ready**: Server configured for HTTPS in production

---

## 🚀 Production Deployment

### Server Deployment (Heroku/Railway/DigitalOcean)
1. Set environment variables
2. Use MongoDB Atlas for database
3. Change JWT_SECRET to strong random string
4. Set CORS_ORIGIN to your app's domain
5. Deploy using platform's CLI

### Mobile App Deployment
1. Update API_BASE_URL to production server URL
2. Build for production:
   ```bash
   eas build --platform android
   eas build --platform ios
   ```
3. Submit to app stores

---

## 📱 Testing on Real Device

### Step 1: Find Your Computer's IP
**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

**Mac/Linux:**
```bash
ifconfig | grep "inet "
```

### Step 2: Update API URL
In `services/api.ts`:
```typescript
const API_BASE_URL = 'http://192.168.1.100:5000/api';
```

### Step 3: Ensure Same Network
- Computer and phone must be on same WiFi network
- Disable firewall or allow port 5000

### Step 4: Start Everything
1. Start server: `cd server && npm run dev`
2. Start app: `cd money_tracker && npm start`
3. Scan QR code with Expo Go app

---

## 🎓 Next Steps

1. **Test All Features**: Go through each screen and test functionality
2. **Add Data**: Create expenses, categories, test analytics
3. **Test Offline**: See how app behaves without internet
4. **Customize**: Change colors, add features, improve UI
5. **Deploy**: Deploy to production when ready

---

## 💡 Tips

- **Development**: Use `npm run dev` for hot reload
- **Production**: Use `npm start` for optimized build
- **Debugging**: Check server logs and Metro bundler logs
- **API Testing**: Use Postman or `test.ps1` script
- **Database**: Use MongoDB Compass to view data

---

## ✨ You're All Set!

Your Money Tracker app is now fully integrated with the backend! 

Start tracking expenses and managing your finances! 💰

---

**Need Help?**
- Check server logs for backend issues
- Check Metro bundler logs for frontend issues
- Review TESTING.md for API endpoint testing
- Review README.md for detailed API documentation

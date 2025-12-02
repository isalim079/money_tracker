# 🚀 Money Tracker - Quick Start Guide

Get your Money Tracker app running in 5 minutes!

## ⚡ Prerequisites

- Node.js installed
- MongoDB running (or use our MongoDB Atlas connection)
- Expo CLI (`npm install -g expo-cli`)

## 📦 Step 1: Server Setup (2 minutes)

```bash
cd server
npm install
npm run create-user
# Enter username: demo
# Enter password: demo123
npm run seed-categories
# Enter username: demo
npm run dev
```

✅ Server running on http://localhost:5000

## 📱 Step 2: Mobile App Setup (3 minutes)

```bash
cd ../money_tracker
npm install
```

### Configure API URL

**For Android Emulator:**
The `.env` file is already configured with:
```env
API_BASE_URL=http://10.0.2.2:5000/api
```

**For iOS Simulator:**
Update `.env` to:
```env
API_BASE_URL=http://localhost:5000/api
```

**For Real Device:**
1. Find your computer's IP:
   - Windows: `ipconfig` (look for IPv4)
   - Mac: `ifconfig | grep "inet "`
2. Update `.env`:
```env
API_BASE_URL=http://YOUR_IP:5000/api
```

### Start the App

```bash
npm start
```

Or directly:
```bash
npm run android  # Android
npm run ios      # iOS
```

## 🎯 Step 3: Login & Use

1. Open the app
2. Login with:
   - Username: `demo`
   - Password: `demo123`
3. Start tracking expenses!

## ✨ Features

### 🔐 Authentication
- Login with username/password
- Auto-login on app restart
- Secure token storage

### 💰 Expense Tracking
- Add expenses with amount, category, description
- View monthly dashboard
- View yearly overview
- Delete expenses

### 🏷️ Categories
- Create custom categories
- Choose icons and colors
- Delete categories

### 🌓 Theme
- Dark mode (default)
- Light mode
- Persistent theme selection
- Toggle in header

## 🔧 Troubleshooting

### Can't connect to server?
1. Make sure server is running (`npm run dev` in server folder)
2. Check API_BASE_URL in `.env` and `services/api.ts`
3. Make sure firewall isn't blocking port 5000

### Login fails?
1. Create a user: `npm run create-user` in server folder
2. Check server logs for errors
3. Verify MongoDB is connected

### App crashes?
```bash
npx expo start --clear
```

## 📚 Next Steps

- Read [SETUP.md](./SETUP.md) for detailed documentation
- Read [APP_GUIDE.md](./money_tracker/APP_GUIDE.md) for app features
- Read [server/README.md](./server/README.md) for API documentation

## 🎨 Customize

### Change Theme Colors
Edit `money_tracker/contexts/ThemeContext.tsx`:
```typescript
primary: '#8b5cf6',  // Change this
```

### Add More Categories
Run: `npm run seed-categories` in server folder

### Deploy to Production
See [SETUP.md](./SETUP.md) section "Production Deployment"

---

**Need help?** Check server logs and Metro bundler logs for errors.

**Happy tracking! 💰**

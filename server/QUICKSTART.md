# 🚀 Quick Start Guide

Get your Expense Tracker Server up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
cd server
npm install
```

## Step 2: Configure Environment

The `.env` file is already created. If you need to modify settings:

```bash
# Default configuration:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=change-this-to-a-strong-random-secret-key-in-production
JWT_EXPIRES_IN=7d
CORS_ORIGIN=*
```

## Step 3: Start MongoDB

### Windows:
```powershell
# If MongoDB is installed as a service
net start MongoDB

# Or download from: https://www.mongodb.com/try/download/community
```

### macOS:
```bash
brew services start mongodb-community
```

### Linux:
```bash
sudo systemctl start mongod
```

## Step 4: Build the Server

```bash
npm run build
```

## Step 5: Create Your First User

```bash
npm run create-user
```

Follow the prompts:
- Username: `testuser`
- Password: `password123`
- Email: (optional)

## Step 6: Seed Default Categories (Optional)

```bash
npm run seed-categories
```

Enter username: `testuser`

This creates 8 default categories (Food, Transport, Shopping, Bills, Entertainment, Health, Education, Travel).

## Step 7: Start the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

You should see:
```
╔═══════════════════════════════════════════╗
║   💰 Expense Tracker Server Running      ║
║   Environment: development               ║
║   Port: 5000                             ║
║   MongoDB: Connected                     ║
╚═══════════════════════════════════════════╝
```

## Step 8: Test the Server

Open a new terminal and run:

```bash
.\test.ps1
```

Or manually test with:

```bash
# Test health endpoint
Invoke-RestMethod -Uri "http://localhost:5000/health"
```

## Step 9: Connect Your Mobile App

Update your React Native app to point to:
```
http://localhost:5000/api
```

Or if testing on a real device, use your computer's IP:
```
http://192.168.x.x:5000/api
```

## 🎉 You're All Set!

Your server is now ready to track expenses!

### What's Next?

1. **Read the full documentation**: Check `README.md` for detailed API docs
2. **Test all endpoints**: See `TESTING.md` for comprehensive testing guide
3. **Create more users**: Run `npm run create-user` again
4. **Monitor logs**: Watch the terminal for request logs
5. **Customize**: Modify categories, add features, etc.

## 📞 Need Help?

### Common Issues:

**MongoDB Connection Error?**
- Make sure MongoDB is running
- Check the connection string in `.env`

**Port Already in Use?**
- Change `PORT` in `.env` to a different port

**Can't Login?**
- Make sure you created a user first
- Check username/password are correct

**Module Not Found Error?**
- Run `npm install` again
- Delete `node_modules` and run `npm install`

### Useful Commands:

```bash
# Development with auto-reload
npm run dev

# Build TypeScript
npm run build

# Production mode
npm start

# Create user
npm run create-user

# Seed categories
npm run seed-categories

# Run tests
.\test.ps1
```

---

Enjoy building with Expense Tracker! 💰✨

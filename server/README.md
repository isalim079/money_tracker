# 💰 Expense Tracker Server

A robust RESTful API server for the Money Tracker application, built with Node.js, Express, TypeScript, and MongoDB.

## 🚀 Features

- **Authentication**: JWT-based login system (no registration - users added manually)
- **Expense Management**: Full CRUD operations for expense tracking
- **Category Management**: Create, update, and delete custom expense categories
- **Analytics**: 
  - Monthly expense breakdown
  - Yearly spending overview
  - Category-wise analytics
  - Dashboard summaries
- **TypeScript**: Full type safety throughout the application
- **MongoDB**: Efficient data storage with Mongoose ODM
- **Security**: Helmet, CORS, and password hashing with bcryptjs
- **Validation**: Request validation using express-validator

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:8081
```

5. Start MongoDB:
```bash
# Windows (if MongoDB is installed as a service)
net start MongoDB

# Or start manually
mongod
```

## 🏃 Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

## 👤 User Management

### Create a New User
```bash
npm run create-user
```
Follow the prompts to create a user with username and password.

### Seed Default Categories
```bash
npm run seed-categories
```
This will create default categories (Food, Transport, Shopping, etc.) for a specific user.

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "your_username",
  "password": "your_password"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "...",
      "username": "your_username",
      "email": "email@example.com"
    }
  }
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "username": "your_username",
      "email": "email@example.com",
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

### Expenses

#### Create Expense
```http
POST /api/expenses
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 150.50,
  "description": "Grocery shopping",
  "category": "Food",
  "date": "2025-12-02T10:30:00.000Z"
}

Response:
{
  "success": true,
  "message": "Expense created successfully",
  "data": {
    "expense": {
      "_id": "...",
      "amount": 150.50,
      "description": "Grocery shopping",
      "category": "Food",
      "date": "2025-12-02T10:30:00.000Z"
    }
  }
}
```

#### Get All Expenses
```http
GET /api/expenses?startDate=2025-01-01&endDate=2025-12-31&category=Food&limit=50&skip=0
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "expenses": [...],
    "total": 100,
    "count": 50
  }
}
```

#### Get Expense by ID
```http
GET /api/expenses/:id
Authorization: Bearer <token>
```

#### Update Expense
```http
PUT /api/expenses/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 200.00,
  "description": "Updated description"
}
```

#### Delete Expense
```http
DELETE /api/expenses/:id
Authorization: Bearer <token>
```

### Categories

#### Create Category
```http
POST /api/categories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Groceries",
  "icon": "cart",
  "color": "#10b981"
}
```

#### Get All Categories
```http
GET /api/categories
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "categories": [
      {
        "_id": "...",
        "name": "Food",
        "icon": "restaurant",
        "color": "#ef4444"
      }
    ],
    "count": 6
  }
}
```

#### Update Category
```http
PUT /api/categories/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "color": "#ff0000"
}
```

#### Delete Category
```http
DELETE /api/categories/:id
Authorization: Bearer <token>
```

### Analytics

#### Monthly Analytics
```http
GET /api/analytics/monthly?month=11&year=2025
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "month": 11,
    "year": 2025,
    "total": 5000.00,
    "transactionCount": 45,
    "byCategory": [
      {
        "category": "Food",
        "total": 2000.00,
        "count": 20,
        "percentage": 40
      }
    ],
    "recentTransactions": [...]
  }
}
```

#### Yearly Analytics
```http
GET /api/analytics/yearly?year=2025
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "year": 2025,
    "total": 60000.00,
    "transactionCount": 500,
    "monthlyAverage": 5000.00,
    "monthlyData": [
      { "month": 0, "total": 4500.00, "count": 40 },
      ...
    ],
    "topCategories": [...]
  }
}
```

#### Category Analytics
```http
GET /api/analytics/category?category=Food&startDate=2025-01-01&endDate=2025-12-31
Authorization: Bearer <token>
```

#### Dashboard Summary
```http
GET /api/analytics/dashboard
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "currentMonth": {
      "total": 5000.00,
      "count": 45
    },
    "currentYear": {
      "total": 50000.00,
      "count": 450
    },
    "categoriesCount": 8,
    "recentExpenses": [...]
  }
}
```

## 🗂️ Project Structure

```
server/
├── src/
│   ├── config/
│   │   ├── index.ts           # Configuration settings
│   │   └── database.ts        # MongoDB connection
│   ├── controllers/
│   │   ├── authController.ts      # Authentication logic
│   │   ├── expenseController.ts   # Expense CRUD
│   │   ├── categoryController.ts  # Category CRUD
│   │   └── analyticsController.ts # Analytics logic
│   ├── middlewares/
│   │   ├── auth.ts            # JWT authentication
│   │   ├── errorHandler.ts   # Global error handling
│   │   └── validate.ts        # Request validation
│   ├── models/
│   │   ├── User.ts            # User schema
│   │   ├── Expense.ts         # Expense schema
│   │   └── Category.ts        # Category schema
│   ├── routes/
│   │   ├── authRoutes.ts      # Auth endpoints
│   │   ├── expenseRoutes.ts   # Expense endpoints
│   │   ├── categoryRoutes.ts  # Category endpoints
│   │   └── analyticsRoutes.ts # Analytics endpoints
│   ├── scripts/
│   │   ├── createUser.ts      # User creation script
│   │   └── seedCategories.ts  # Seed default categories
│   └── server.ts              # Main server file
├── .env.example               # Environment variables template
├── .gitignore
├── package.json
└── tsconfig.json
```

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Helmet**: Security headers
- **CORS**: Configurable cross-origin resource sharing
- **Validation**: Input validation and sanitization

## 🧪 Testing the API

### Using cURL

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'

# Create Expense
curl -X POST http://localhost:5000/api/expenses \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"amount":50.00,"description":"Lunch","category":"Food"}'

# Get Expenses
curl -X GET http://localhost:5000/api/expenses \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Using Postman/Insomnia

1. Import the API endpoints
2. Set `Authorization` header with Bearer token
3. Test each endpoint with sample data

## 📊 Database Schema

### User
- `username` (String, unique, required)
- `password` (String, hashed, required)
- `email` (String, optional)
- `createdAt`, `updatedAt` (Timestamps)

### Expense
- `userId` (ObjectId, ref: User)
- `amount` (Number, required, min: 0.01)
- `description` (String, required)
- `category` (String, required)
- `date` (Date, required)
- `createdAt`, `updatedAt` (Timestamps)

### Category
- `userId` (ObjectId, ref: User)
- `name` (String, required)
- `icon` (String, required)
- `color` (String, hex format, required)
- `createdAt`, `updatedAt` (Timestamps)

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongosh

# If not running, start it
mongod
```

### Port Already in Use
Change the `PORT` in `.env` file to a different port.

### TypeScript Compilation Error
```bash
npm run build
```

## 📝 License

ISC

## 👨‍💻 Author

Created for Money Tracker App

---

**Note**: Remember to change the `JWT_SECRET` in production to a strong, random value!

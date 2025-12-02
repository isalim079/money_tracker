# 🧪 Testing Guide for Expense Tracker Server

This guide will help you test all endpoints of the server.

## Prerequisites

1. **Start MongoDB**:
   - If MongoDB is not installed, download from: https://www.mongodb.com/try/download/community
   - Start MongoDB service (Windows):
     ```powershell
     # If MongoDB is installed as a service
     net start MongoDB
     
     # Or run manually in a new terminal
     mongod
     ```

2. **Start the Server**:
   ```bash
   cd server
   npm run dev
   ```
   
   Server should start on `http://localhost:5000`

## Step-by-Step Testing

### Step 1: Create a User

```bash
npm run create-user
```

Example:
```
Enter username: testuser
Enter password: password123
Enter email (optional): test@example.com
```

### Step 2: Seed Categories (Optional)

```bash
npm run seed-categories
```

Enter the username you just created: `testuser`

### Step 3: Test Endpoints

#### Using PowerShell (Windows)

**1. Login**
```powershell
$loginBody = @{
    username = "testuser"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"

# Save token
$token = $response.data.token
Write-Host "Token: $token"
```

**2. Get Profile**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/profile" -Method Get -Headers $headers
```

**3. Get Categories**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/categories" -Method Get -Headers $headers
```

**4. Create Category**
```powershell
$categoryBody = @{
    name = "Groceries"
    icon = "cart"
    color = "#10b981"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/categories" -Method Post -Body $categoryBody -ContentType "application/json" -Headers $headers
```

**5. Create Expense**
```powershell
$expenseBody = @{
    amount = 150.50
    description = "Weekly groceries"
    category = "Food"
    date = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
} | ConvertTo-Json

$expense = Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Post -Body $expenseBody -ContentType "application/json" -Headers $headers
Write-Host "Created expense ID: $($expense.data.expense._id)"
```

**6. Get All Expenses**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Get -Headers $headers
```

**7. Get Monthly Analytics**
```powershell
$month = (Get-Date).Month - 1  # 0-indexed
$year = (Get-Date).Year

Invoke-RestMethod -Uri "http://localhost:5000/api/analytics/monthly?month=$month&year=$year" -Method Get -Headers $headers
```

**8. Get Dashboard Summary**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/analytics/dashboard" -Method Get -Headers $headers
```

**9. Update Expense**
```powershell
$expenseId = $expense.data.expense._id

$updateBody = @{
    amount = 200.00
    description = "Updated groceries"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/$expenseId" -Method Put -Body $updateBody -ContentType "application/json" -Headers $headers
```

**10. Delete Expense**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/$expenseId" -Method Delete -Headers $headers
```

#### Using cURL (Cross-platform)

**1. Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"testuser\",\"password\":\"password123\"}"
```

**2. Create Expense (save token from login)**
```bash
TOKEN="your-token-here"

curl -X POST http://localhost:5000/api/expenses \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"amount\":50.00,\"description\":\"Lunch\",\"category\":\"Food\",\"date\":\"2025-12-02T10:30:00Z\"}"
```

**3. Get Expenses**
```bash
curl -X GET http://localhost:5000/api/expenses \
  -H "Authorization: Bearer $TOKEN"
```

**4. Get Monthly Analytics**
```bash
curl -X GET "http://localhost:5000/api/analytics/monthly?month=11&year=2025" \
  -H "Authorization: Bearer $TOKEN"
```

## Testing with Postman/Insomnia/Thunder Client

### 1. Import Collection

Create these requests in your API client:

**Environment Variables:**
- `base_url`: `http://localhost:5000/api`
- `token`: (will be set after login)

**Requests:**

1. **Login**
   - POST: `{{base_url}}/auth/login`
   - Body (JSON):
   ```json
   {
     "username": "testuser",
     "password": "password123"
   }
   ```
   - Save token from response to `{{token}}` variable

2. **Get Profile**
   - GET: `{{base_url}}/auth/profile`
   - Headers: `Authorization: Bearer {{token}}`

3. **Get Categories**
   - GET: `{{base_url}}/categories`
   - Headers: `Authorization: Bearer {{token}}`

4. **Create Category**
   - POST: `{{base_url}}/categories`
   - Headers: `Authorization: Bearer {{token}}`
   - Body (JSON):
   ```json
   {
     "name": "Groceries",
     "icon": "cart",
     "color": "#10b981"
   }
   ```

5. **Create Expense**
   - POST: `{{base_url}}/expenses`
   - Headers: `Authorization: Bearer {{token}}`
   - Body (JSON):
   ```json
   {
     "amount": 150.50,
     "description": "Weekly groceries",
     "category": "Food",
     "date": "2025-12-02T10:30:00Z"
   }
   ```

6. **Get All Expenses**
   - GET: `{{base_url}}/expenses`
   - Headers: `Authorization: Bearer {{token}}`

7. **Get Monthly Analytics**
   - GET: `{{base_url}}/analytics/monthly?month=11&year=2025`
   - Headers: `Authorization: Bearer {{token}}`

8. **Get Yearly Analytics**
   - GET: `{{base_url}}/analytics/yearly?year=2025`
   - Headers: `Authorization: Bearer {{token}}`

9. **Get Dashboard Summary**
   - GET: `{{base_url}}/analytics/dashboard`
   - Headers: `Authorization: Bearer {{token}}`

## Automated Test Script

Create a file `test.ps1` for automated testing:

```powershell
# test.ps1
Write-Host "🧪 Testing Expense Tracker API" -ForegroundColor Cyan

# 1. Test Health
Write-Host "`n📍 Testing Health Endpoint..." -ForegroundColor Yellow
Invoke-RestMethod -Uri "http://localhost:5000/health"

# 2. Login
Write-Host "`n🔐 Testing Login..." -ForegroundColor Yellow
$loginBody = @{
    username = "testuser"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
$token = $response.data.token
Write-Host "✅ Login successful. Token: $($token.Substring(0, 20))..." -ForegroundColor Green

$headers = @{
    Authorization = "Bearer $token"
}

# 3. Get Profile
Write-Host "`n👤 Testing Get Profile..." -ForegroundColor Yellow
$profile = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/profile" -Method Get -Headers $headers
Write-Host "✅ Profile: $($profile.data.user.username)" -ForegroundColor Green

# 4. Get Categories
Write-Host "`n📁 Testing Get Categories..." -ForegroundColor Yellow
$categories = Invoke-RestMethod -Uri "http://localhost:5000/api/categories" -Method Get -Headers $headers
Write-Host "✅ Found $($categories.data.count) categories" -ForegroundColor Green

# 5. Create Expense
Write-Host "`n💸 Testing Create Expense..." -ForegroundColor Yellow
$expenseBody = @{
    amount = 99.99
    description = "Test expense"
    category = "Food"
    date = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
} | ConvertTo-Json

$expense = Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Post -Body $expenseBody -ContentType "application/json" -Headers $headers
Write-Host "✅ Created expense ID: $($expense.data.expense._id)" -ForegroundColor Green

# 6. Get All Expenses
Write-Host "`n📊 Testing Get Expenses..." -ForegroundColor Yellow
$expenses = Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Get -Headers $headers
Write-Host "✅ Found $($expenses.data.count) expenses" -ForegroundColor Green

# 7. Get Dashboard
Write-Host "`n📈 Testing Dashboard..." -ForegroundColor Yellow
$dashboard = Invoke-RestMethod -Uri "http://localhost:5000/api/analytics/dashboard" -Method Get -Headers $headers
Write-Host "✅ Current month total: $($dashboard.data.currentMonth.total)" -ForegroundColor Green

# 8. Delete Expense
Write-Host "`n🗑️ Testing Delete Expense..." -ForegroundColor Yellow
Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/$($expense.data.expense._id)" -Method Delete -Headers $headers
Write-Host "✅ Expense deleted successfully" -ForegroundColor Green

Write-Host "`n✨ All tests completed!" -ForegroundColor Cyan
```

Run: `.\test.ps1`

## Expected Results

✅ **All endpoints should return:**
- Status code: 200 (success) or 201 (created)
- JSON response with `success: true`
- Proper data structure

❌ **Error cases should return:**
- Status code: 400/401/404/500
- JSON response with `success: false` and `message`

## Common Issues

### 1. MongoDB Connection Error
**Error:** `MongoDB connection error`
**Solution:** Start MongoDB service

### 2. Invalid Token
**Error:** `Invalid token` or `Authentication required`
**Solution:** Login again to get a fresh token

### 3. User Not Found
**Error:** `User not found`
**Solution:** Create user using `npm run create-user`

### 4. Port Already in Use
**Error:** `EADDRINUSE`
**Solution:** Change PORT in `.env` or kill process using port 5000

## Monitoring

Monitor server logs in the terminal where you ran `npm run dev`. You should see:
- Request method and path
- Response status codes
- Any errors

## Next Steps

1. Test all CRUD operations for expenses
2. Test all CRUD operations for categories
3. Test all analytics endpoints
4. Test error cases (invalid data, missing fields, etc.)
5. Test with multiple users
6. Integration with mobile app

---

Happy Testing! 🎉

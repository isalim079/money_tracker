# test.ps1 - Automated API Testing Script
Write-Host "🧪 Testing Expense Tracker API" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Check if server is running
try {
    Invoke-RestMethod -Uri "http://localhost:5000/health" -ErrorAction Stop | Out-Null
} catch {
    Write-Host "❌ Server is not running on port 5000!" -ForegroundColor Red
    Write-Host "Please start the server with: npm run dev" -ForegroundColor Yellow
    exit 1
}

# 1. Test Health
Write-Host "📍 Testing Health Endpoint..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/health"
    Write-Host "✅ Health check passed: $($health.message)" -ForegroundColor Green
} catch {
    Write-Host "❌ Health check failed" -ForegroundColor Red
    exit 1
}

# 2. Login
Write-Host "`n🔐 Testing Login..." -ForegroundColor Yellow
$loginBody = @{
    username = "testuser"
    password = "password123"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
    $token = $response.data.token
    Write-Host "✅ Login successful" -ForegroundColor Green
    Write-Host "   User: $($response.data.user.username)" -ForegroundColor Gray
    Write-Host "   Token: $($token.Substring(0, 30))..." -ForegroundColor Gray
} catch {
    Write-Host "❌ Login failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "💡 Make sure you created a user with: npm run create-user" -ForegroundColor Yellow
    exit 1
}

$headers = @{
    Authorization = "Bearer $token"
}

# 3. Get Profile
Write-Host "`n👤 Testing Get Profile..." -ForegroundColor Yellow
try {
    $profile = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/profile" -Method Get -Headers $headers
    Write-Host "✅ Profile retrieved successfully" -ForegroundColor Green
    Write-Host "   Username: $($profile.data.user.username)" -ForegroundColor Gray
    Write-Host "   User ID: $($profile.data.user.id)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Get profile failed" -ForegroundColor Red
}

# 4. Get Categories
Write-Host "`n📁 Testing Get Categories..." -ForegroundColor Yellow
try {
    $categories = Invoke-RestMethod -Uri "http://localhost:5000/api/categories" -Method Get -Headers $headers
    Write-Host "✅ Found $($categories.data.count) categories" -ForegroundColor Green
    if ($categories.data.count -eq 0) {
        Write-Host "💡 Seed categories with: npm run seed-categories" -ForegroundColor Yellow
    } else {
        $categories.data.categories | Select-Object -First 3 | ForEach-Object {
            Write-Host "   - $($_.name) ($($_.icon), $($_.color))" -ForegroundColor Gray
        }
    }
} catch {
    Write-Host "❌ Get categories failed" -ForegroundColor Red
}

# 5. Create Category
Write-Host "`n➕ Testing Create Category..." -ForegroundColor Yellow
$categoryBody = @{
    name = "Test Category $(Get-Random)"
    icon = "star"
    color = "#ff6b6b"
} | ConvertTo-Json

try {
    $newCategory = Invoke-RestMethod -Uri "http://localhost:5000/api/categories" -Method Post -Body $categoryBody -ContentType "application/json" -Headers $headers
    Write-Host "✅ Category created: $($newCategory.data.category.name)" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Category creation failed (might already exist)" -ForegroundColor Yellow
}

# 6. Create Expense
Write-Host "`n💸 Testing Create Expense..." -ForegroundColor Yellow
$expenseBody = @{
    amount = 99.99
    description = "Test expense $(Get-Date -Format 'HH:mm:ss')"
    category = "Food"
    date = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
} | ConvertTo-Json

try {
    $expense = Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Post -Body $expenseBody -ContentType "application/json" -Headers $headers
    Write-Host "✅ Expense created successfully" -ForegroundColor Green
    Write-Host "   ID: $($expense.data.expense._id)" -ForegroundColor Gray
    Write-Host "   Amount: ৳$($expense.data.expense.amount)" -ForegroundColor Gray
    Write-Host "   Description: $($expense.data.expense.description)" -ForegroundColor Gray
    $expenseId = $expense.data.expense._id
} catch {
    Write-Host "❌ Create expense failed" -ForegroundColor Red
}

# 7. Get All Expenses
Write-Host "`n📊 Testing Get Expenses..." -ForegroundColor Yellow
try {
    $expenses = Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Get -Headers $headers
    Write-Host "✅ Found $($expenses.data.count) expenses (Total: $($expenses.data.total))" -ForegroundColor Green
    if ($expenses.data.count -gt 0) {
        $expenses.data.expenses | Select-Object -First 3 | ForEach-Object {
            Write-Host "   - ৳$($_.amount) - $($_.description) ($($_.category))" -ForegroundColor Gray
        }
    }
} catch {
    Write-Host "❌ Get expenses failed" -ForegroundColor Red
}

# 8. Get Single Expense
if ($expenseId) {
    Write-Host "`n🔍 Testing Get Single Expense..." -ForegroundColor Yellow
    try {
        $singleExpense = Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/$expenseId" -Method Get -Headers $headers
        Write-Host "✅ Retrieved expense: $($singleExpense.data.expense.description)" -ForegroundColor Green
    } catch {
        Write-Host "❌ Get single expense failed" -ForegroundColor Red
    }
}

# 9. Update Expense
if ($expenseId) {
    Write-Host "`n✏️ Testing Update Expense..." -ForegroundColor Yellow
    $updateBody = @{
        amount = 150.00
        description = "Updated test expense"
    } | ConvertTo-Json

    try {
        $updated = Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/$expenseId" -Method Put -Body $updateBody -ContentType "application/json" -Headers $headers
        Write-Host "✅ Expense updated: $($updated.data.expense.description)" -ForegroundColor Green
    } catch {
        Write-Host "❌ Update expense failed" -ForegroundColor Red
    }
}

# 10. Get Monthly Analytics
Write-Host "`n📈 Testing Monthly Analytics..." -ForegroundColor Yellow
$month = (Get-Date).Month - 1
$year = (Get-Date).Year

try {
    $monthly = Invoke-RestMethod -Uri "http://localhost:5000/api/analytics/monthly?month=$month&year=$year" -Method Get -Headers $headers
    Write-Host "✅ Monthly analytics retrieved" -ForegroundColor Green
    Write-Host "   Month: $($monthly.data.month + 1)/$($monthly.data.year)" -ForegroundColor Gray
    Write-Host "   Total: ৳$($monthly.data.total)" -ForegroundColor Gray
    Write-Host "   Transactions: $($monthly.data.transactionCount)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Monthly analytics failed" -ForegroundColor Red
}

# 11. Get Yearly Analytics
Write-Host "`n📊 Testing Yearly Analytics..." -ForegroundColor Yellow
try {
    $yearly = Invoke-RestMethod -Uri "http://localhost:5000/api/analytics/yearly?year=$year" -Method Get -Headers $headers
    Write-Host "✅ Yearly analytics retrieved" -ForegroundColor Green
    Write-Host "   Year: $($yearly.data.year)" -ForegroundColor Gray
    Write-Host "   Total: ৳$($yearly.data.total)" -ForegroundColor Gray
    Write-Host "   Transactions: $($yearly.data.transactionCount)" -ForegroundColor Gray
    Write-Host "   Monthly Average: ৳$([math]::Round($yearly.data.monthlyAverage, 2))" -ForegroundColor Gray
} catch {
    Write-Host "❌ Yearly analytics failed" -ForegroundColor Red
}

# 12. Get Dashboard Summary
Write-Host "`n📱 Testing Dashboard Summary..." -ForegroundColor Yellow
try {
    $dashboard = Invoke-RestMethod -Uri "http://localhost:5000/api/analytics/dashboard" -Method Get -Headers $headers
    Write-Host "✅ Dashboard summary retrieved" -ForegroundColor Green
    Write-Host "   Current Month Total: ৳$($dashboard.data.currentMonth.total)" -ForegroundColor Gray
    Write-Host "   Current Month Count: $($dashboard.data.currentMonth.count)" -ForegroundColor Gray
    Write-Host "   Current Year Total: ৳$($dashboard.data.currentYear.total)" -ForegroundColor Gray
    Write-Host "   Categories: $($dashboard.data.categoriesCount)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Dashboard summary failed" -ForegroundColor Red
}

# 13. Delete Expense
if ($expenseId) {
    Write-Host "`n🗑️ Testing Delete Expense..." -ForegroundColor Yellow
    try {
        Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/$expenseId" -Method Delete -Headers $headers | Out-Null
        Write-Host "✅ Expense deleted successfully" -ForegroundColor Green
    } catch {
        Write-Host "❌ Delete expense failed" -ForegroundColor Red
    }
}

Write-Host "`n================================" -ForegroundColor Cyan
Write-Host "✨ All tests completed!" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

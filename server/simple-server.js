const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/money_tracker';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// Simple Schemas
const categorySchema = new mongoose.Schema({
  name: String,
  icon: String,
  color: String
}, { timestamps: true });

const userExpenseSchema = new mongoose.Schema({
  amount: Number,
  description: String,
  category: String,
  date: { type: Date, default: Date.now }
}, { _id: true, timestamps: true });

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: String,
  userExpense: [userExpenseSchema]
}, { timestamps: true });

const Category = mongoose.model('Category', categorySchema);
const User = mongoose.model('User', userSchema);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// ===== EXPENSE ROUTES =====

// Get expenses for a user
app.get('/api/expenses', async (req, res) => {
  try {
    const { username } = req.query;
    if (!username) {
      return res.status(400).json({ error: 'username query param required' });
    }
    const user = await User.findOne({ username });
    if (!user) return res.json([]);
    const expenses = (user.userExpense || []).sort((a, b) => new Date(b.date) - new Date(a.date));
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create expense under a user
app.post('/api/expenses', async (req, res) => {
  try {
    const { username, amount, description, category, date } = req.body;
    if (!username) return res.status(400).json({ error: 'username required' });
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'User not found' });
    const newExp = { amount, description, category, date: date || new Date() };
    user.userExpense.push(newExp);
    await user.save();
    const created = user.userExpense[user.userExpense.length - 1];
    res.json(created);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete expense from a user by embedded _id
app.delete('/api/expenses/:id', async (req, res) => {
  try {
    const { username } = req.query;
    if (!username) return res.status(400).json({ error: 'username query param required' });
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'User not found' });
    const before = user.userExpense.length;
    user.userExpense = user.userExpense.filter(e => String(e._id) !== String(req.params.id));
    if (user.userExpense.length === before) return res.status(404).json({ error: 'Expense not found' });
    await user.save();
    res.json({ message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===== CATEGORY ROUTES =====

// Get all categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create category
app.post('/api/categories', async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.json(category);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete category
app.delete('/api/categories/:id', async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===== AUTH (SIMPLE) =====

// Simple login without JWT: checks username/password in DB and returns success
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password required' });
    }

    const user = await User.findOne({ username });
    if (!user || user.password !== password) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    return res.json({ success: true, message: 'Login successful', data: { username } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Start Server
const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
╔════════════════════════════════╗
║  💰 Server Running on :${PORT}    ║
╚════════════════════════════════╝
  `);
});

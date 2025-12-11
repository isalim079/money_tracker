const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const MONGODB_URI = 'mongodb+srv://expense_tracker:vYSAtPAXgim0rKOS@cluster0.sja1kis.mongodb.net/money_tracker';

const categorySchema = new mongoose.Schema({
  name: String,
  icon: String,
  color: String,
  animatedJson: Object
});

const Category = mongoose.model('Category', categorySchema);
const userSchema = new mongoose.Schema({ username: { type: String, unique: true }, password: String });
const User = mongoose.model('User', userSchema);

const defaultCategories = [
  { name: 'Food', icon: '', color: '#ef4444', animatedJson: JSON.parse(fs.readFileSync(path.join(__dirname, 'json', 'food.json'), 'utf8')) },
  { name: 'Transport', icon: '', color: '#f59e0b', animatedJson: JSON.parse(fs.readFileSync(path.join(__dirname, 'json', 'transport.json'), 'utf8')) },
  { name: 'Shopping', icon: '', color: '#10b981', animatedJson: JSON.parse(fs.readFileSync(path.join(__dirname, 'json', 'shopping.json'), 'utf8')) },
  { name: 'Bills', icon: '', color: '#3b82f6', animatedJson: JSON.parse(fs.readFileSync(path.join(__dirname, 'json', 'bills.json'), 'utf8')) },
  { name: 'Entertainment', icon: '', color: '#8b5cf6', animatedJson: JSON.parse(fs.readFileSync(path.join(__dirname, 'json', 'entertainment.json'), 'utf8')) },
  { name: 'Restaurant', icon: '', color: '#ec4899', animatedJson: JSON.parse(fs.readFileSync(path.join(__dirname, 'json', 'restaurant.json'), 'utf8')) },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing categories
    await Category.deleteMany({});
    console.log('🗑️  Cleared old categories');

    // Insert default categories
    await Category.insertMany(defaultCategories);
    console.log('✅ Added default categories');

    // Seed default user
    const defaultUser = { username: 'demo', password: 'demo123' };
    await User.deleteMany({ username: defaultUser.username });
    await User.create(defaultUser);
    console.log('✅ Seeded default user: demo / demo123');

    console.log('\n✅ Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seed();

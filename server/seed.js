const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://expense_tracker:vYSAtPAXgim0rKOS@cluster0.sja1kis.mongodb.net/money_tracker';

const categorySchema = new mongoose.Schema({
  name: String,
  icon: String,
  color: String
});

const Category = mongoose.model('Category', categorySchema);
const userSchema = new mongoose.Schema({ username: { type: String, unique: true }, password: String });
const User = mongoose.model('User', userSchema);

const defaultCategories = [
  { name: 'Food', icon: 'restaurant', color: '#ef4444' },
  { name: 'Transport', icon: 'car', color: '#f59e0b' },
  { name: 'Shopping', icon: 'cart', color: '#10b981' },
  { name: 'Bills', icon: 'document-text', color: '#3b82f6' },
  { name: 'Entertainment', icon: 'game-controller', color: '#8b5cf6' },
  { name: 'Health', icon: 'fitness', color: '#ec4899' },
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

import mongoose from 'mongoose';
import readline from 'readline';
import dotenv from 'dotenv';
import { User } from '../models/User';
import { Category } from '../models/Category';
import { config } from '../config';

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query: string): Promise<string> => {
  return new Promise((resolve) => rl.question(query, resolve));
};

const defaultCategories = [
  { name: 'Food', icon: 'restaurant', color: '#ef4444' },
  { name: 'Transport', icon: 'car', color: '#3b82f6' },
  { name: 'Shopping', icon: 'cart', color: '#ec4899' },
  { name: 'Bills', icon: 'document-text', color: '#f59e0b' },
  { name: 'Entertainment', icon: 'game-controller', color: '#8b5cf6' },
  { name: 'Health', icon: 'fitness', color: '#10b981' },
  { name: 'Education', icon: 'school', color: '#06b6d4' },
  { name: 'Travel', icon: 'airplane', color: '#f97316' },
];

const seedCategories = async () => {
  try {
    console.log('\n🌱 Seeding Default Categories\n');

    // Connect to MongoDB
    await mongoose.connect(config.mongoUri);
    console.log('✅ Connected to MongoDB\n');

    const username = await question('Enter username to seed categories for: ');

    if (!username) {
      console.log('❌ Username is required!');
      process.exit(1);
    }

    // Find user
    const user = await User.findOne({ username });
    if (!user) {
      console.log('❌ User not found!');
      process.exit(1);
    }

    console.log(`\n📦 Seeding categories for user: ${user.username}\n`);

    // Delete existing categories
    await Category.deleteMany({ userId: user._id });

    // Create default categories
    const categories = await Category.insertMany(
      defaultCategories.map((cat) => ({
        ...cat,
        userId: user._id,
      }))
    );

    console.log('✅ Categories seeded successfully!\n');
    console.log(`Total categories created: ${categories.length}\n`);
    console.log('Categories:');
    console.log('─────────────────────────');
    categories.forEach((cat) => {
      console.log(`• ${cat.name} (${cat.icon}) - ${cat.color}`);
    });
    console.log();

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding categories:', error);
    process.exit(1);
  } finally {
    rl.close();
  }
};

seedCategories();

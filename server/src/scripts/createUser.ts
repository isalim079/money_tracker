import mongoose from 'mongoose';
import readline from 'readline';
import dotenv from 'dotenv';
import { User } from '../models/User';
import { config } from '../config';

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query: string): Promise<string> => {
  return new Promise((resolve) => rl.question(query, resolve));
};

const createUser = async () => {
  try {
    console.log('\n🚀 Creating New User for Expense Tracker\n');

    // Connect to MongoDB
    await mongoose.connect(config.mongoUri);
    console.log('✅ Connected to MongoDB\n');

    const username = await question('Enter username: ');
    const password = await question('Enter password: ');
    const email = await question('Enter email (optional): ');

    if (!username || !password) {
      console.log('❌ Username and password are required!');
      process.exit(1);
    }

    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      console.log('❌ User with this username already exists!');
      process.exit(1);
    }

    // Create user
    const user = await User.create({
      username,
      password,
      email: email || undefined,
    });

    console.log('\n✅ User created successfully!');
    console.log('\nUser Details:');
    console.log('─────────────────────────');
    console.log(`ID: ${user._id}`);
    console.log(`Username: ${user.username}`);
    console.log(`Email: ${user.email || 'N/A'}`);
    console.log(`Created At: ${user.createdAt}`);
    console.log('\n💡 You can now login with these credentials\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating user:', error);
    process.exit(1);
  } finally {
    rl.close();
  }
};

createUser();

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/Book.js';
import connectDB from './config/db.js';

dotenv.config();
await connectDB();

const sampleBooks = [
  { title: '1984 by George Orwell', available: true },
  { title: 'Sapiens by Yuval Noah Harari', available: true },
  { title: 'The Alchemist by Paulo Coelho', available: true },
];

try {
  await Book.deleteMany(); // Clear existing books
  await Book.insertMany(sampleBooks);
  console.log('✅ Sample books inserted!');
  process.exit();
} catch (error) {
  console.error('❌ Seeding failed:', error.message);
  process.exit(1);
}

// server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Route Imports
import bookRoutes from './routes/bookRoutes.js';
import analyticsRoutes from './routes/analytics.js';
import logRoutes from './routes/logRoutes.js';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import userAuthRoutes from './routes/userAuthRoutes.js';
import issueRoutes from './routes/issueRoutes.js';

// DB Config
import connectDB from './config/db.js';

dotenv.config();
connectDB(); // MongoDB connection

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/books', bookRoutes);          // 📚 Book operations
app.use('/api/analytics', analyticsRoutes); // 📊 Usage analytics
app.use('/api/logs', logRoutes);            // 📄 Activity logs
app.use('/api/users', userRoutes);          // 👤 User routes
app.use('/api/admin', adminRoutes);
app.use('/api/user', userAuthRoutes);
app.use('/api/issue', issueRoutes);         // 📖 Issue book routes

// Root
app.get('/', (req, res) => {
  res.send('📚 Library Management API is running...');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

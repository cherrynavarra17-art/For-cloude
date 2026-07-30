import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './database/connection.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
await connectDB();

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'ChynCore API is running' });
});

app.listen(PORT, () => {
  console.log(`✅ ChynCore API running on http://localhost:${PORT}`);
});

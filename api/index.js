import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser'
import adminRouter from './routes/admin.js';
import userRouter from './routes/auth.js';
import postRouter from './routes/post.js';
import pool from './db.js';

dotenv.config()

const app = express()
app.use(cors({ origin: true, credentials: true }))
app.use(cookieParser())
app.use(express.json())

// API Routes
app.use('/api/admin', adminRouter)
app.use('/api/auth', userRouter)
app.use('/api/posts', postRouter)

// check health 
app.get('/health', (req, res) => {
  res.json({ status: 'OK' })
})

app.get('/api/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.status(200).json({ status: 'OK', dbTime: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ error: 'Database not reachable' });
  }
});

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`)
})

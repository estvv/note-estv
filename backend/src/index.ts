import express from 'express';
import { rateLimit } from 'express-rate-limit';
import dotenv from 'dotenv';
import { initDatabase } from './db/index.js';
import authRoutes from './routes/auth.js';
import notesRoutes from './routes/notes.js';
import foldersRoutes from './routes/folders.js';
import sharedRoutes from './routes/shared.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3006;

// Trust proxy - set to specific number for security
app.set('trust proxy', 2);

initDatabase();

app.use(express.json({ limit: '1mb' }));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10000,
  message: { success: false, error: 'Too many requests' },
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api', limiter);


app.get('/health', (req, res) => {
  res.json({ status: 'ok', commit: process.env.APP_COMMIT || 'dev' });
});

app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/folders', foldersRoutes);
app.use('/api/shared', sharedRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
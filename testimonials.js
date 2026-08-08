import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

import { login } from './auth.js';
import carsRouter from './routes/cars.js';
import testimonialsRouter from './routes/testimonials.js';
import uploadRouter from './routes/upload.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3333;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  const token = login(username, password);
  if (!token) return res.status(401).json({ error: 'Usuário ou senha inválidos' });
  res.json({ token });
});

app.use('/api/cars', carsRouter);
app.use('/api/testimonials', testimonialsRouter);
app.use('/api/upload', uploadRouter);

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`✅ Achados Automotivos API rodando em http://localhost:${PORT}`);
});

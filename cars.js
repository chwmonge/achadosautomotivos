import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'achados-automotivos-dev-secret';
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
// Default password: "achados123" — TROQUE isso no arquivo .env do servidor
const ADMIN_PASS_HASH = process.env.ADMIN_PASS_HASH ||
  bcrypt.hashSync(process.env.ADMIN_PASS || 'achados123', 10);

export function login(username, password) {
  if (username !== ADMIN_USER) return null;
  if (!bcrypt.compareSync(password, ADMIN_PASS_HASH)) return null;
  return jwt.sign({ user: username }, JWT_SECRET, { expiresIn: '7d' });
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Não autenticado' });
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Sessão inválida ou expirada' });
  }
}

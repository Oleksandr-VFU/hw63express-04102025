import jwt from 'jsonwebtoken';
import { JWT_SECRET, findUserById } from '../routes/auth.mjs';

// Мідлвар для логування запитів
export const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl || req.url;
  const ip = req.ip || req.connection.remoteAddress || req.socket.remoteAddress || 'unknown';
  
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
  next();
};

// JWT middleware для захищених маршрутів
export const jwtAuthMiddleware = (req, res, next) => {
  const token = req.cookies.jwt;
  
  if (!token) {
    return res.status(401).json({ 
      error: 'Доступ заборонено: відсутній токен' 
    });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = findUserById(decoded.id);
    
    if (!user) {
      res.clearCookie('jwt');
      return res.status(401).json({ 
        error: 'Користувача не знайдено' 
      });
    }
    
    // Додаємо інформацію про користувача до request
    req.user = {
      id: user.id,
      username: user.username,
      role: user.role
    };
    
    next();
    
  } catch (error) {
    res.clearCookie('jwt');
    return res.status(401).json({ 
      error: 'Недійсний токен' 
    });
  }
};

// Middleware для перевірки admin прав
export const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ 
      error: 'Потрібні права адміністратора' 
    });
  }
  next();
};

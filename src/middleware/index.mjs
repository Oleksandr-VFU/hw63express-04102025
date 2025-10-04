// Мідлвар для логування запитів
export const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl || req.url;
  const ip = req.ip || req.connection.remoteAddress || req.socket.remoteAddress || 'unknown';
  
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
  next();
};

// Мідлвар для аутентифікації
export const authMiddleware = (req, res, next) => {
  // Перевірка чи це браузерний запит (Accept: text/html)
  const acceptsHtml = req.headers.accept && req.headers.accept.includes('text/html');
  
  // Перевірка токену в заголовку Authorization або в query параметрах
  const authHeader = req.headers.authorization;
  const queryToken = req.query.token;
  
  let token = null;
  
  // Витягуємо токен з заголовку Authorization (Bearer token)
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  } else if (queryToken) {
    token = queryToken;
  }
  
  // Якщо це браузерний запит і немає токену, надаємо дефолтний токен для перегляду
  if (acceptsHtml && !token) {
    token = 'admin456'; // Універсальний токен для всіх браузерних запитів
  }
  
  const validTokens = ['user123', 'admin456', 'test789', 'valid-token'];
  
  if (!token) {
    return res.status(401).send('Unauthorized: No token provided');
  }
  
  if (!validTokens.includes(token)) {
    return res.status(401).send('Unauthorized: Invalid token');
  }
  
  // Додаємо інформацію про користувача до request об'єкту
  req.user = { token, role: token === 'admin456' ? 'admin' : 'user' };
  next();
};

// Мідлвар для валідації даних користувача
export const validateUserData = (req, res, next) => {
  const { name, email } = req.body;
  
  // Перевірка наявності обов'язкових полів для POST і PUT запитів
  if (req.method === 'POST' || req.method === 'PUT') {
    if (!name || name.trim().length === 0) {
      return res.status(400).send('Bad Request: Name is required');
    }
    
    if (name.length < 2) {
      return res.status(400).send('Bad Request: Name must be at least 2 characters long');
    }
    
    if (name.length > 50) {
      return res.status(400).send('Bad Request: Name must not exceed 50 characters');
    }
    
    // Валідація email (якщо надано)
    if (email) {
      if (!email.includes('@')) {
        return res.status(400).send('Bad Request: Invalid email format');
      }
      
      // Більш детальна валідація email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).send('Bad Request: Invalid email format');
      }
      
      if (email.length > 100) {
        return res.status(400).send('Bad Request: Email must not exceed 100 characters');
      }
    }
  }
  
  next();
};

// Мідлвар для перевірки прав доступу до статей
export const articleAuthMiddleware = (req, res, next) => {
  // Перевірка аутентифікації (має бути req.user після authMiddleware)
  if (!req.user) {
    return res.status(401).send('Unauthorized: Authentication required');
  }
  
  const { role } = req.user;
  
  // Всі операції зі статтями доступні тільки для admin ролі
  if (role !== 'admin') {
    return res.status(403).send('Forbidden: Admin access required for this operation');
  }
  
  next();
};

// Мідлвар для валідації даних статей
export const validateArticleData = (req, res, next) => {
  const { title, content } = req.body;
  
  if (req.method === 'POST' || req.method === 'PUT') {
    if (!title || title.trim().length === 0) {
      return res.status(400).send('Bad Request: Title is required');
    }
    
    if (title.length < 3) {
      return res.status(400).send('Bad Request: Title must be at least 3 characters long');
    }
    
    if (title.length > 200) {
      return res.status(400).send('Bad Request: Title must not exceed 200 characters');
    }
    
    if (content) {
      if (content.length > 10000) {
        return res.status(400).send('Bad Request: Content must not exceed 10000 characters');
      }
      
      if (content.trim().length < 10) {
        return res.status(400).send('Bad Request: Content must be at least 10 characters long');
      }
    }
  }
  
  next();
};
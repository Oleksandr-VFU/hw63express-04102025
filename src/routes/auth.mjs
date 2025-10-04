import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const router = express.Router();

// JWT Secret
const JWT_SECRET = 'simple-jwt-secret';

// Простий список користувачів (замість бази даних)
const users = [
  {
    id: 1,
    username: 'admin',
    password: '', // буде заповнено
    role: 'admin'
  },
  {
    id: 2,
    username: 'user',
    password: '', // буде заповнено
    role: 'user'
  }
];

// Ініціалізація хешів
async function initUsers() {
  users[0].password = await bcrypt.hash('admin123', 10);
  users[1].password = await bcrypt.hash('user123', 10);
}
initUsers();

// GET /auth/login - форма входу
router.get('/login', (req, res) => {
  res.render('auth/login', { title: 'Вхід' });
});

// GET /auth/register - форма реєстрації
router.get('/register', (req, res) => {
  res.render('auth/register', { title: 'Реєстрація' });
});

// POST /auth/login - вхід
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  
  // Знаходимо користувача
  const user = users.find(u => u.username === username);
  if (!user) {
    return res.send(`
      <h1>Помилка входу</h1>
      <p style="color: red;">Неправильний логін або пароль</p>
      <a href="/">Спробувати знову</a>
    `);
  }
  
  // Перевіряємо пароль
  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.send(`
      <h1>Помилка входу</h1>
      <p style="color: red;">Неправильний логін або пароль</p>
      <a href="/">Спробувати знову</a>
    `);
  }
  
  // Генеруємо JWT
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  // Зберігаємо в httpOnly cookie
  res.cookie('jwt', token, {
    httpOnly: true,
    maxAge: 3600000 // 1 година
  });
  
  // Редирект на головну сторінку після успішного входу
  res.redirect('/');
});

// POST /auth/register - реєстрація
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  
  // Перевіряємо чи користувач існує
  if (users.find(u => u.username === username)) {
    return res.send(`
      <h1>Помилка реєстрації</h1>
      <p style="color: red;">Користувач з таким логіном вже існує</p>
      <a href="/">Спробувати знову</a>
    `);
  }
  
  // Хешуємо пароль
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Створюємо користувача
  const newUser = {
    id: users.length + 1,
    username,
    password: hashedPassword,
    role: 'user'
  };
  users.push(newUser);
  
  // Генеруємо JWT
  const token = jwt.sign(
    { id: newUser.id, username: newUser.username, role: newUser.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  // Зберігаємо в httpOnly cookie
  res.cookie('jwt', token, {
    httpOnly: true,
    maxAge: 3600000 // 1 година
  });
  
  // Редирект на головну сторінку після успішної реєстрації
  res.redirect('/');
});

// POST /auth/logout - вихід
router.post('/logout', (req, res) => {
  res.clearCookie('jwt');
  // Редирект на головну сторінку після виходу
  res.redirect('/');
});

// Функція для пошуку користувача (для middleware)
const findUserById = (id) => users.find(u => u.id === id);

// Експортуємо потрібні функції та константи
export { JWT_SECRET, findUserById };
export default router;
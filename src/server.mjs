import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import ejs from 'ejs';
import cookieParser from 'cookie-parser';
import usersRouter from './routes/users.mjs';
import articlesRouter from './routes/articles.mjs';
import settingsRouter from './routes/settings.mjs';
import authRouter from './routes/auth.mjs';
import { requestLogger, jwtAuthMiddleware, requireAdmin } from './middleware/index.mjs';

// Отримуємо __dirname для ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Створюємо EXPRESS сервер
const app = express();
const PORT = 3000;

// Налаштування шаблонізаторів
app.set('view engine', 'pug'); // Дефолтний view engine для Pug
app.set('views', path.join(__dirname, 'views'));

// Реєстрація EJS engine для .ejs файлів
app.engine('ejs', ejs.renderFile);

// Middleware для парсингу JSON
app.use(express.json());

// Middleware для парсингу URL-encoded даних форм
app.use(express.urlencoded({ extended: true }));

// Middleware для парсингу cookies
app.use(cookieParser());

// Налаштування статичних файлів
app.use(express.static(path.join(__dirname, '..', 'public')));

// Маршрути сервера

// Root route з мідлваром логування - показуємо форму авторизації
app.get('/', requestLogger, (req, res) => {
  // Перевіряємо чи користувач вже авторизований
  const token = req.cookies.jwt;
  if (token) {
    // Якщо є токен, показуємо профіль або дашборд
    res.send(`
      <h1>Ласкаво просимо!</h1>
      <p>Ви авторизовані</p>
      <a href="/users">Користувачі</a> | 
      <a href="/articles">Статті</a> | 
      <a href="/settings">Налаштування</a>
      <br><br>
      <form action="/auth/logout" method="POST">
        <button type="submit">Вийти</button>
      </form>
    `);
  } else {
    // Якщо немає токену, показуємо форми авторизації
    res.send(`
      <h1>Авторизація</h1>
      
      <h2>Вхід</h2>
      <form action="/auth/login" method="POST">
        <div>
          <label>Логін:</label>
          <input type="text" name="username" value="admin" required>
          <small>(admin або user)</small>
        </div>
        <div>
          <label>Пароль:</label>
          <input type="password" name="password" value="admin123" required>
          <small>(admin123 або user123)</small>
        </div>
        <button type="submit">Увійти</button>
      </form>

      <h2>Реєстрація</h2>
      <form action="/auth/register" method="POST">
        <div>
          <label>Логін:</label>
          <input type="text" name="username" required>
        </div>
        <div>
          <label>Пароль:</label>
          <input type="password" name="password" required>
        </div>
        <button type="submit">Зареєструватися</button>
      </form>

      <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        form { margin: 20px 0; padding: 20px; border: 1px solid #ccc; }
        div { margin: 10px 0; }
        label { display: inline-block; width: 100px; }
        input { padding: 5px; margin: 0 10px; }
        button { padding: 8px 16px; background: #007cba; color: white; border: none; cursor: pointer; }
        small { color: #666; }
      </style>
    `);
  }
});

// Публічні маршрути (без JWT авторизації)
app.use('/auth', authRouter);
app.use('/settings', settingsRouter);

// Захищені маршрути (потребують JWT авторизації)
app.use('/users', jwtAuthMiddleware, usersRouter);
app.use('/articles', jwtAuthMiddleware, requireAdmin, articlesRouter);

// Глобальні обробники помилок

// Обробка неіснуючих маршрутів (404)
app.use((req, res) => {
  res.status(404).send('Not Found');
});

// Глобальна обробка помилок (500)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Internal Server Error');
});

// Запускаємо сервер
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

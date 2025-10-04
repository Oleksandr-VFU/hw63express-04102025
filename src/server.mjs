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
import { HomeController } from './controllers/HomeController.mjs';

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

// Root route з мідлваром логування - показуємо форму авторизації або дашборд
app.get('/', requestLogger, HomeController.getHomePage);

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

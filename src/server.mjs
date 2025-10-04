import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import ejs from 'ejs';
import usersRouter from './routes/users.mjs';
import articlesRouter from './routes/articles.mjs';
import { requestLogger } from './middleware/index.mjs';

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

// Налаштування статичних файлів
app.use(express.static(path.join(__dirname, '..', 'public')));

// Маршрути сервера

// Root route з мідлваром логування
app.get('/', requestLogger, (req, res) => {
  res.status(200).send('Get root route');
});

// Підключення модульних маршрутів
app.use('/users', usersRouter);
app.use('/articles', articlesRouter);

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

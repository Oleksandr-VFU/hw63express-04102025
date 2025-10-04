# Робота зі статичними файлами, Cookies та JWT на сервері Express

## Опис проекту

Цей проект є продовженням розробки серверу з попереднього завдання. Express.js сервер з **інтеграцією статичних файлів, cookies та JWT авторизації**. Сервер поєднує **Pug та EJS шаблонізатори** з сучасними веб-технологіями для створення повнофункціонального веб-додатку.

**Реалізовані завдання:**
- ✅ **Статичні файли**: Налаштування favicon для всіх сторінок
- ✅ **Робота з Cookies**: Система збереження тем оформлення
- ✅ **JWT авторизація**: Повна система аутентифікації з httpOnly cookies
- ✅ **MVC архітектура** з чистим розділенням коду

## Технології

- **Node.js + Express.js 5.1.0** - основа сервера
- **Pug** - шаблонізатор для користувачів та головної сторінки
- **EJS** - шаблонізатор для статей
- **JWT (jsonwebtoken)** - токени авторизації з httpOnly cookies
- **bcryptjs** - хешування паролів
- **cookie-parser** - робота з cookies для тем та JWT
- **Статичні файли** - favicon та CSS стилі

## Структура проекту

```
src/
├── server.mjs           # Головний сервер з JWT middleware
├── public/              # Статичні файли
│   └── favicon.ico      # Favicon для всіх сторінок
├── middleware/
│   └── index.mjs        # JWT аутентифікація та логування
├── controllers/
│   ├── index.mjs        # Централізований експорт
│   ├── HomeController.mjs # Контролер головної сторінки
│   ├── UserController.mjs
│   └── ArticleController.mjs
├── models/              # CRUD операції і бізнес-логіка
│   ├── index.mjs
│   ├── User.mjs
│   └── Article.mjs
├── views/               # Шаблони з підтримкою favicon
│   ├── home/            # Головна сторінка
│   │   ├── auth.pug     # Форма авторизації
│   │   └── dashboard.pug # Дашборд після входу
│   ├── auth/            # JWT авторизація
│   │   ├── login.pug
│   │   ├── register.pug
│   │   └── profile.pug
│   ├── settings/        # Налаштування тем
│   │   └── settings.pug
│   ├── users/           # Pug шаблони з favicon
│   │   ├── layout.pug
│   │   ├── users.pug
│   │   └── user.pug
│   ├── articles/        # EJS шаблони з favicon
│   │   ├── articles.ejs
│   │   └── article.ejs
│   └── [View classes]   # JSON відповіді
├── routes/              # Маршрути з JWT захистом
│   ├── auth.mjs         # JWT реєстрація/логін/logout
│   ├── settings.mjs     # Cookies для тем
│   ├── users.mjs        # Захищені JWT маршрути
│   └── articles.mjs     # Захищені JWT + admin маршрути
└── data/
    └── mockData.mjs     # Mock дані для демонстрації
```

**Особливості архітектури:**
- **Централізовані index.mjs** у кожній директорії для чистого імпорту
- **Модульна структура** з чітким розділенням відповідальностей

## Реалізовані завдання

### 1. Статичні файли 📁
**Налаштування сервера для відображення favicon у всіх HTML-сторінках**
- ✅ Додано `favicon.ico` до папки `public/`
- ✅ Налаштовано Express для обслуговування статичних файлів
- ✅ Впроваджено тег `<link rel="icon" href="/favicon.ico">` у всі Pug та EJS шаблони
- ✅ Favicon відображається на всіх сторінках: головна, користувачі, статті, авторизація

### 2. Робота з Cookies 🍪
**Функціональність збереження налаштувань користувача через cookies**
- ✅ Створено маршрут `/settings` для вибору теми оформлення
- ✅ Використано `cookie-parser` для створення та читання cookies
- ✅ Реалізовано 4 теми: `light`, `dark`, `blue`, `green`
- ✅ Тема зберігається в cookie та застосовується автоматично
- ✅ Cookie з темою доступні без авторизації

### 3. Інтеграція JWT 🔐
**Функціональність авторизації користувачів через JWT**
- ✅ Створено маршрути `/auth/register`, `/auth/login`, `/auth/logout`
- ✅ JWT токени генеруються при успішній авторизації
- ✅ Впроваджено JWT middleware для захищених маршрутів
- ✅ Токени зберігаються в **httpOnly cookies** для безпеки
- ✅ Хешування паролів через `bcryptjs`
- ✅ Розділення на публічні та захищені маршрути

## Функціональність сервера

### Головна сторінка `/`
- **Неавторизовані**: Форма входу/реєстрації з готовими тестовими даними
- **Авторизовані**: Дашборд з навігацією та кнопкою виходу
- **Favicon**: Відображається на всіх сторінках

### Тестові акаунти
- `admin` / `admin123` - має доступ до всіх розділів включно зі статтями
- `user` / `user123` - має доступ до користувачів та налаштувань

## API Маршрути

### Публічні маршрути (без JWT)
- `GET /` - Головна сторінка з формою авторизації або дашбордом
- `GET /auth/login` - Форма входу  
- `GET /auth/register` - Форма реєстрації
- `POST /auth/login` - Вхід з генерацією JWT в httpOnly cookie
- `POST /auth/register` - Реєстрація з генерацією JWT в httpOnly cookie
- `POST /auth/logout` - Вихід з очищенням JWT cookie
- `GET /settings` - Сторінка вибору теми оформлення
- `POST /settings/theme` - Збереження теми в cookie

### Захищені маршрути (потребують JWT)
**Users** - доступ для всіх авторизованих користувачів:
- `GET /users` - Список користувачів (Pug шаблон)
- `GET /users/:id` - Деталі користувача (Pug шаблон)
- `POST /users` - Створення користувача (JSON)
- `PUT /users/:id` - Оновлення користувача (JSON)
- `DELETE /users/:id` - Видалення користувача (JSON)

**Articles** - доступ тільки для admin ролі:
- `GET /articles` - Список статей (EJS шаблон)
- `GET /articles/:id` - Деталі статті (EJS шаблон)  
- `POST /articles` - Створення статті (JSON)
- `PUT /articles/:id` - Оновлення статті (JSON)
- `DELETE /articles/:id` - Видалення статті (JSON)

## Обробка помилок у шаблонізаторах

### 404 Not Found - Ресурс не знайдено

**Для браузерних запитів (HTML):**
- **Users (Pug)** - рендериться `users/user.pug` з параметром `userExists: false`
- **Articles (EJS)** - рендериться `articles/article.ejs` з параметром `articleExists: false`  
- Показується стилізована сторінка з повідомленням про помилку
- Надаються посилання для навігації назад до списку
- Відображаються доступні API endpoints для цього ресурсу

**Для API запитів (JSON):**
- Повертається статус `404` з текстовим повідомленням `"Not Found"`

### Приклади помилок

**Неіснуючий користувач через браузер:**
```
GET /users/999
→ HTML сторінка: "Користувач з ID '999' не існує в системі"
→ HTTP статус: 404
```

**Неіснуючий користувач через API:**
```bash
curl -H "Authorization: Bearer user123" \
     -H "Accept: application/json" \
     http://localhost:3000/users/999
→ "Not Found" (404)
```

**Неіснуюча стаття через браузер:**
```
GET /articles/999  
→ HTML сторінка: "Стаття з ID '999' не існує в системі"
→ HTTP статус: 404
```

**Неіснуюча стаття через API:**
```bash
curl -H "Authorization: Bearer admin456" \
     -H "Accept: application/json" \
     http://localhost:3000/articles/999
→ "Not Found" (404)
```

## Автентифікація

**Bearer токен (API):**
```bash
Authorization: Bearer user123
Authorization: Bearer admin456  # для статей
```

**Query параметр:**
```bash
?token=user123
```

**Автоматично для браузера:**
- HTML запити отримують токен `admin456` автоматично
- Дозволяє переглядати сторінки без токенів

## Валідація

### Правила валідації

**Users (POST/PUT):**
- `name` - обов'язкове, 2-50 символів (без пробілів на краях)
- `email` - опціональне, регулярний вираз `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, макс. 100 символів

**Articles (POST/PUT):**
- `title` - обов'язкове, 3-200 символів (без пробілів на краях)
- `content` - опціональне, 10-10000 символів (без пробілів на краях)

### Повідомлення про помилки валідації (400 Bad Request)

**Users:**
- `"Bad Request: Name is required"` - поле name відсутнє або порожнє
- `"Bad Request: Name must be at least 2 characters long"` - name менше 2 символів
- `"Bad Request: Name must not exceed 50 characters"` - name більше 50 символів
- `"Bad Request: Invalid email format"` - email не відповідає регулярному виразу
- `"Bad Request: Email must not exceed 100 characters"` - email більше 100 символів

**Articles:**
- `"Bad Request: Title is required"` - поле title відсутнє або порожнє
- `"Bad Request: Title must be at least 3 characters long"` - title менше 3 символів
- `"Bad Request: Title must not exceed 200 characters"` - title більше 200 символів
- `"Bad Request: Content must be at least 10 characters long"` - content менше 10 символів (без пробілів)
- `"Bad Request: Content must not exceed 10000 characters"` - content більше 10000 символів

## Встановлення та запуск

```bash
# Клонування проекту
git clone <repository-url>
cd hw4-express

# Встановлення залежностей
npm install

# Запуск серверу
npm start
# або
node src/server.mjs
```

Сервер буде доступний на `http://localhost:3000`

## Тестування функціональності

### 1. Статичні файли
- Відкрийте будь-яку сторінку в браузері
- Перевірте, що favicon відображається у вкладці браузера

### 2. Cookies (теми)
```bash
# Відкрийте http://localhost:3000/settings
# Виберіть тему (light, dark, blue, green)
# Перевірте, що тема застосовується та зберігається
```

### 3. JWT авторизація
```bash
# 1. Відкрийте http://localhost:3000
# 2. Увійдіть як admin (admin/admin123) або user (user/user123)  
# 3. Перевірте доступ до захищених розділів
# 4. Спробуйте доступ до /articles (тільки для admin)
```

## Приклади використання

### Браузер
- `http://localhost:3000` - Головна сторінка з авторизацією
- `http://localhost:3000/users` - Користувачі (потребує JWT)
- `http://localhost:3000/articles` - Статті (потребує JWT + admin)
- `http://localhost:3000/settings` - Налаштування тем (публічно)

### API запити з JWT cookies
JWT токени автоматично передаються через httpOnly cookies після авторизації.

**Отримати користувачів (потребує JWT cookie):**
```bash
curl http://localhost:3000/users \
  -H "Accept: application/json" \
  --cookie-jar cookies.txt
```

**Створити користувача (потребує JWT cookie):**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"name": "John", "email": "john@example.com"}'
```

## Безпека

### JWT токени
- **httpOnly cookies** - захист від XSS атак
- **Хешування паролів** через bcryptjs з salt=10
- **Автоматичне очищення** невалідних токенів
- **Час життя токенів**: 1 година

### Рівні доступу
- **Публічні**: /, /auth/*, /settings/*
- **Користувачі**: /users/* (будь-який JWT)
- **Адміністратори**: /articles/* (JWT + admin роль)

## Обробка помилок

### JWT помилки
- **401 Unauthorized**: Відсутній або невалідний токен
- **403 Forbidden**: Недостатньо прав (не admin для статей)

### Загальні помилки  
- **404 Not Found**: Ресурс не знайдено
- **500 Internal Server Error**: Помилка сервера

## Архітектурні рішення

### Декомпозиція коду
- **HomeController** - логіка головної сторінки винесена з server.mjs
- **Pug шаблони** - чиста розмітка без inline HTML
- **Централізовані middleware** - JWT авторизація в одному місці
- **Модульна структура** - чіткий розділ відповідальностей

### Технічні особливості
- **Dual templating**: Pug для авторизації, EJS для статей
- **Cookie-based JWT**: Без необхідності Bearer токенів
- **Favicon integration**: Автоматичне підключення до всіх шаблонів
- **Theme persistence**: Cookies зберігають налаштування між сеансами

## Mock дані

У `src/data/mockData.mjs`:
- **Користувачі**: ['1', '2', '3', '123']
- **Статті**: ['1', '2', '3', '456']

## Конфігурація шаблонізаторів

```javascript
// server.mjs
app.set('view engine', 'pug');      // Дефолтний для Pug
app.engine('ejs', ejs.renderFile);  // Додатковий для EJS

// Використання в контролерах
res.render('users/users', data);           // Pug
res.render('articles/articles.ejs', data); // EJS
```

## Потік обробки запитів

**Браузерні запити:**
```
GET /users → UserController → UserModel → Pug Template → HTML
GET /articles → ArticleController → ArticleModel → EJS Template → HTML
GET / → Простий текст "Get root route"
```

**API запити:**
```
GET /users → UserController → UserModel → UserView → JSON
GET /articles → ArticleController → ArticleModel → ArticleView → JSON
```

## Автор

**Oleksandr Komnatskyi**

---

*Проект демонструє повну інтеграцію статичних файлів, cookies та JWT авторизації в Express.js сервері з підтримкою двох шаблонізаторів та сучасними принципами безпеки.*
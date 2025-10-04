# Express.js сервер з інтеграцією шаблонізаторів (Pug + EJS) + REST API

## Опис проекту

Express.js сервер з **двома шаблонізаторами**: **Pug для користувачів** (`/users`) та **EJS для статей** (`/articles`). Сервер автоматично повертає HTML (браузер) або JSON (API) залежно від типу запиту.

**Ключові особливості:**
- ✅ Одночасна робота Pug та EJS на одному сервері
- ✅ MVC архітектура з контент-негоціацією  
- ✅ Автентифікація через Bearer токени
- ✅ Різні рівні доступу: користувачі (всі токени) + статті (тільки admin)
- ✅ Валідація даних через middleware

## Технології

- **Node.js + Express.js 5.1.0** - основа сервера
- **Pug** - шаблонізатор для `/users` (лаконічний синтаксис)
- **EJS** - шаблонізатор для `/articles` (JavaScript в HTML)
- **MVC паттерн** - розділення логіки
- **Middleware** - аутентифікація, валідація, логування

## Структура проекту

```
src/
├── server.mjs           # Головний сервер (Pug + EJS)
├── middleware/
│   └── index.mjs        # Централізовані middleware (аутентифікація, валідація)
├── models/              # CRUD операції і бізнес-логіка
│   ├── index.mjs        # Централізований експорт моделей
│   ├── User.mjs         # Модель користувача
│   └── Article.mjs      # Модель статті
├── views/               # Презентаційний рівень (HTML + JSON)
│   ├── index.mjs        # Централізований експорт View класів
│   ├── users/           # Pug шаблони
│   │   ├── layout.pug   # Базовий layout
│   │   ├── users.pug    # Список користувачів
│   │   └── user.pug     # Деталі користувача
│   ├── articles/        # EJS шаблони
│   │   ├── articles.ejs # Список статей
│   │   └── article.ejs  # Деталі статті
│   ├── UserView.mjs     # JSON відповіді для користувачів
│   └── ArticleView.mjs  # JSON відповіді для статей
├── controllers/         # Логічний рівень (HTML/JSON контролери)
│   ├── index.mjs        # Централізований експорт контролерів
│   ├── UserController.mjs
│   └── ArticleController.mjs
├── routes/              # Маршрути + middleware інтеграція
│   ├── users.mjs        # Маршрути користувачів
│   └── articles.mjs     # Маршрути статей
└── data/                # Mock дані для демонстрації
    └── mockData.mjs
```

**Особливості архітектури:**
- **Централізовані index.mjs** у кожній директорії для чистого імпорту
- **Модульна структура** з чітким розділенням відповідальностей

## API Маршрути

### Root Route
- `GET /` → "Get root route" (текст, з логуванням)

### Users (Pug шаблони + JSON API) - всі автентифіковані користувачі
- `GET /users` → HTML (users.pug) або JSON 
- `GET /users/:id` → HTML (user.pug) або JSON (з 404 обробкою)
- `POST /users` → JSON створення (потребує валідацію name/email)
- `PUT /users/:id` → JSON оновлення (потребує валідацію)
- `DELETE /users/:id` → 204 No Content

**Middleware:** аутентифікація (будь-який валідний токен) + валідація для POST/PUT  
**Токени:** user123, admin456, test789, valid-token

### Articles (EJS шаблони + JSON API) - тільки admin роль
- `GET /articles` → HTML (articles.ejs) або JSON
- `GET /articles/:id` → HTML (article.ejs) або JSON (з 404 обробкою)  
- `POST /articles` → JSON створення (потребує валідацію title/content)
- `PUT /articles/:id` → JSON оновлення (потребує валідацію)
- `DELETE /articles/:id` → 204 No Content

**Middleware:** аутентифікація + admin права + валідація для POST/PUT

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
# Встановлення
npm install

# Запуск
npm start
# або
node src/server.mjs
```

Сервер буде доступний на `http://localhost:3000`

## Приклади використання

### Браузер
- `http://localhost:3000/users` - HTML сторінка користувачів (Pug)
- `http://localhost:3000/articles` - HTML сторінка статей (EJS)

### API запити

**Отримати користувачів:**
```bash
curl http://localhost:3000/users \
  -H "Authorization: Bearer user123"
```

**Створити користувача:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer user123" \
  -d '{"name": "John", "email": "john@example.com"}'
```

**Отримати статті (потребує admin):**
```bash
curl http://localhost:3000/articles \
  -H "Authorization: Bearer admin456"
```

## Статус-коди і помилки

### Успішні відповіді
- **200 OK** - успішний GET/PUT
- **201 Created** - успішний POST  
- **204 No Content** - успішний DELETE

### Помилки клієнта
- **400 Bad Request** - помилка валідації (див. секцію Валідація)
- **401 Unauthorized** - немає токену або невалідний токен
- **403 Forbidden** - немає admin прав (для статей)
- **404 Not Found** - ресурс не знайдено

### Помилки сервера
- **500 Internal Server Error** - непередбачена помилка

### Повідомлення про помилки аутентифікації
- `"Unauthorized: No token provided"` - токен відсутній
- `"Unauthorized: Invalid token"` - токен не знаходиться в списку валідних
- `"Forbidden: Admin access required for this operation"` - спроба доступу до статей без admin ролі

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

*Проект демонструє інтеграцію двох шаблонізаторів в рамках одного Express.js сервера з повною підтримкою як веб-інтерфейсу, так і REST API.*
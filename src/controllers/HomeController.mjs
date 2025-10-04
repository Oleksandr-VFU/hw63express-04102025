import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../routes/auth.mjs';

// Контролер для головної сторінки
export const HomeController = {
  // GET / - головна сторінка
  getHomePage: (req, res) => {
    try {
      const token = req.cookies.jwt;
      
      if (token) {
        // Перевіряємо валідність токену
        try {
          jwt.verify(token, JWT_SECRET);
          // Токен валідний - показуємо дашборд
          res.render('home/dashboard', { 
            title: 'Дашборд - Головна сторінка' 
          });
        } catch (error) {
          // Токен невалідний - очищуємо і показуємо форму авторизації
          res.clearCookie('jwt');
          res.render('home/auth', { 
            title: 'Авторизація - Вхід до системи' 
          });
        }
      } else {
        // Немає токену - показуємо форму авторизації
        res.render('home/auth', { 
          title: 'Авторизація - Вхід до системи' 
        });
      }
    } catch (error) {
      console.error('Помилка на головній сторінці:', error);
      res.status(500).send('Внутрішня помилка сервера');
    }
  }
};
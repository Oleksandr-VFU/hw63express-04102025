import { UserModel } from '../models/index.mjs';
import { UserView } from '../views/index.mjs';

/**
 * Simple User Controller - мінімальна обробка запитів
 */
export class UserController {
  
  // GET /users
  static getAllUsers(req, res) {
    // Перевіряємо чи запит прийшов через браузер (Accept: text/html)
    const acceptsHtml = req.headers.accept && req.headers.accept.includes('text/html');
    
    if (acceptsHtml) {
      // Рендеримо HTML сторінку з Pug
      const users = UserModel.getAll();
      res.render('users/users', { 
        title: 'Користувачі',
        users: users
      });
    } else {
      // Повертаємо JSON для API
      res.send(UserView.renderUsersList());
    }
  }

  // GET /users/:userId
  static getUserById(req, res) {
    const userId = req.params.userId;
    const acceptsHtml = req.headers.accept && req.headers.accept.includes('text/html');
    
    // Перевірка існування користувача
    if (!UserModel.exists(userId)) {
      if (acceptsHtml) {
        // Рендеримо HTML сторінку з помилкою
        res.status(404).render('users/user', {
          title: 'Користувач не знайдений',
          userId: userId,
          userExists: false
        });
      } else {
        // Повертаємо JSON помилку для API
        return res.status(404).send('Not Found');
      }
      return;
    }
    
    if (acceptsHtml) {
      // Рендеримо HTML сторінку користувача
      res.render('users/user', {
        title: `Користувач ${userId}`,
        userId: userId,
        userExists: true
      });
    } else {
      // Повертаємо JSON для API
      res.send(UserView.renderUserById(userId));
    }
  }

  // POST /users
  static createUser(req, res) {
    res.status(201).send(UserView.renderCreated());
  }

  // PUT /users/:userId
  static updateUser(req, res) {
    const userId = req.params.userId;
    
    // Перевірка існування користувача
    if (!UserModel.exists(userId)) {
      return res.status(404).send('Not Found');
    }
    
    res.send(UserView.renderUpdated(userId));
  }

  // DELETE /users/:userId
  static deleteUser(req, res) {
    const userId = req.params.userId;
    
    // Перевірка існування користувача
    if (!UserModel.exists(userId)) {
      return res.status(404).send('Not Found');
    }
    
    res.status(204).send();
  }
}
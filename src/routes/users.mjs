import express from 'express';
import { authMiddleware, validateUserData } from '../middleware/index.mjs';
import { UserController } from '../controllers/index.mjs';

const router = express.Router();

// Застосовуємо аутентифікацію до всіх маршрутів користувачів
router.use(authMiddleware);

// GET /users - отримати всіх користувачів
router.get('/', UserController.getAllUsers);

// POST /users - створити нового користувача
router.post('/', validateUserData, UserController.createUser);

// GET /users/:userId - отримати користувача за ID
router.get('/:userId', UserController.getUserById);

// PUT /users/:userId - оновити користувача
router.put('/:userId', validateUserData, UserController.updateUser);

// DELETE /users/:userId - видалити користувача
router.delete('/:userId', UserController.deleteUser);

export default router;
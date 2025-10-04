import express from 'express';
import { UserController } from '../controllers/index.mjs';

const router = express.Router();

// JWT middleware вже застосовано в server.mjs

// GET /users - отримати всіх користувачів
router.get('/', UserController.getAllUsers);

// POST /users - створити нового користувача
router.post('/', UserController.createUser);

// GET /users/:userId - отримати користувача за ID
router.get('/:userId', UserController.getUserById);

// PUT /users/:userId - оновити користувача
router.put('/:userId', UserController.updateUser);

// DELETE /users/:userId - видалити користувача
router.delete('/:userId', UserController.deleteUser);

export default router;
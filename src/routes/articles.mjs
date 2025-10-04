import express from 'express';
import { authMiddleware, articleAuthMiddleware, validateArticleData } from '../middleware/index.mjs';
import { ArticleController } from '../controllers/index.mjs';

const router = express.Router();

// Застосовуємо аутентифікацію та авторизацію до всіх маршрутів статей
router.use(authMiddleware);
router.use(articleAuthMiddleware);

// GET /articles - отримати всі статті
router.get('/', ArticleController.getAllArticles);

// POST /articles - створити нову статтю
router.post('/', validateArticleData, ArticleController.createArticle);

// GET /articles/:articleId - отримати статтю за ID
router.get('/:articleId', ArticleController.getArticleById);

// PUT /articles/:articleId - оновити статтю
router.put('/:articleId', validateArticleData, ArticleController.updateArticle);

// DELETE /articles/:articleId - видалити статтю
router.delete('/:articleId', ArticleController.deleteArticle);

export default router;
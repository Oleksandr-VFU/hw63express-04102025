import express from 'express';
import { ArticleController } from '../controllers/index.mjs';

const router = express.Router();

// JWT middleware та requireAdmin вже застосовані в server.mjs

// GET /articles - отримати всі статті
router.get('/', ArticleController.getAllArticles);

// POST /articles - створити нову статтю
router.post('/', ArticleController.createArticle);

// GET /articles/:articleId - отримати статтю за ID
router.get('/:articleId', ArticleController.getArticleById);

// PUT /articles/:articleId - оновити статтю
router.put('/:articleId', ArticleController.updateArticle);

// DELETE /articles/:articleId - видалити статтю
router.delete('/:articleId', ArticleController.deleteArticle);

export default router;
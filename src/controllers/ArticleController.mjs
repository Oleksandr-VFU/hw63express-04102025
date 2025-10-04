import { ArticleModel } from '../models/index.mjs';
import { ArticleView } from '../views/index.mjs';

/**
 * Simple Article Controller - мінімальна обробка запитів
 */
export class ArticleController {
  
  // GET /articles
  static getAllArticles(req, res) {
    // Перевіряємо чи запит прийшов через браузер (Accept: text/html)
    const acceptsHtml = req.headers.accept && req.headers.accept.includes('text/html');
    
    if (acceptsHtml) {
      // Рендеримо HTML сторінку з EJS
      const articles = ArticleModel.getAll();
      res.render('articles/articles.ejs', { 
        title: 'Статті',
        articles: articles
      });
    } else {
      // Повертаємо JSON для API
      res.send(ArticleView.renderArticlesList());
    }
  }

  // GET /articles/:articleId
  static getArticleById(req, res) {
    const articleId = req.params.articleId;
    const acceptsHtml = req.headers.accept && req.headers.accept.includes('text/html');
    
    // Перевірка існування статті
    if (!ArticleModel.exists(articleId)) {
      if (acceptsHtml) {
        // Рендеримо HTML сторінку з помилкою
        res.status(404).render('articles/article.ejs', {
          title: 'Стаття не знайдена',
          articleId: articleId,
          articleExists: false
        });
      } else {
        // Повертаємо JSON помилку для API
        return res.status(404).send('Not Found');
      }
      return;
    }
    
    if (acceptsHtml) {
      // Рендеримо HTML сторінку статті
      res.render('articles/article.ejs', {
        title: `Стаття ${articleId}`,
        articleId: articleId,
        articleExists: true
      });
    } else {
      // Повертаємо JSON для API
      res.send(ArticleView.renderArticleById(articleId));
    }
  }

  // POST /articles
  static createArticle(req, res) {
    res.status(201).send(ArticleView.renderCreated());
  }

  // PUT /articles/:articleId
  static updateArticle(req, res) {
    const articleId = req.params.articleId;
    
    // Перевірка існування статті
    if (!ArticleModel.exists(articleId)) {
      return res.status(404).send('Not Found');
    }
    
    res.send(ArticleView.renderUpdated(articleId));
  }

  // DELETE /articles/:articleId
  static deleteArticle(req, res) {
    const articleId = req.params.articleId;
    
    // Перевірка існування статті
    if (!ArticleModel.exists(articleId)) {
      return res.status(404).send('Not Found');
    }
    
    res.status(204).send();
  }
}
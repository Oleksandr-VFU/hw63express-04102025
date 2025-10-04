/**
 * Simple Article View - мінімальне форматування відповідей
 */
export class ArticleView {
  // Список статей
  static renderArticlesList() {
    return 'Get articles route';
  }

  // Стаття за ID
  static renderArticleById(articleId) {
    return `Get article by Id route: ${articleId}`;
  }

  // Створення статті
  static renderCreated() {
    return 'Post articles route';
  }

  // Оновлення статті
  static renderUpdated(articleId) {
    return `Put article by Id route: ${articleId}`;
  }

  // Помилки
  static renderError(message) {
    return message;
  }
}
import { existingArticleIds } from '../data/mockData.mjs';

/**
 * Simple Article Model - базові CRUD операції
 */
export class ArticleModel {
  // Отримати всі статті
  static getAll() {
    return existingArticleIds;
  }

  // Отримати статтю за ID
  static getById(articleId) {
    return existingArticleIds.includes(articleId) ? articleId : null;
  }

  // Створити статтю
  static create(articleData) {
    return true; // Симуляція успіху
  }

  // Оновити статтю
  static update(articleId, articleData) {
    return existingArticleIds.includes(articleId);
  }

  // Видалити статтю
  static delete(articleId) {
    return existingArticleIds.includes(articleId);
  }

  // Перевірити існування
  static exists(articleId) {
    return existingArticleIds.includes(articleId);
  }
}
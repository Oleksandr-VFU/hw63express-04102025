import { existingUserIds } from '../data/mockData.mjs';

/**
 * Simple User Model - базові CRUD операції
 */
export class UserModel {
  // Отримати всіх користувачів
  static getAll() {
    return existingUserIds;
  }

  // Отримати користувача за ID
  static getById(userId) {
    return existingUserIds.includes(userId) ? userId : null;
  }

  // Створити користувача
  static create(userData) {
    return true; // Симуляція успіху
  }

  // Оновити користувача
  static update(userId, userData) {
    return existingUserIds.includes(userId);
  }

  // Видалити користувача
  static delete(userId) {
    return existingUserIds.includes(userId);
  }

  // Перевірити існування
  static exists(userId) {
    return existingUserIds.includes(userId);
  }
}
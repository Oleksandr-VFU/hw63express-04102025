/**
 * Simple User View - мінімальне форматування відповідей
 */
export class UserView {
  // Список користувачів
  static renderUsersList() {
    return 'Get users route';
  }

  // Користувач за ID
  static renderUserById(userId) {
    return `Get user by Id route: ${userId}`;
  }

  // Створення користувача
  static renderCreated() {
    return 'Post users route';
  }

  // Оновлення користувача
  static renderUpdated(userId) {
    return `Put user by Id route: ${userId}`;
  }

  // Помилки
  static renderError(message) {
    return message;
  }
}
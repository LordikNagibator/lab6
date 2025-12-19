
(function() {
  const BASE_URL = 'https://jsonplaceholder.typicode.com';

  /**
   * Вспомогательная функция для выполнения fetch-запросов
   * @param {string} endpoint - Конечная точка API (например, '/users')
   * @param {object} options - Настройки для fetch (метод, тело, заголовки)
   * @returns {Promise<any>}
   */
  async function request(endpoint, options = {}) {
    try {
      const response = await fetch(BASE_URL + endpoint, options);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      // .json() вернет 204 (пустой ответ) для DELETE, что нормально
      // но для POST/PUT/GET мы ожидаем JSON
      if (response.status === 204) {
        return null;
      }
      return await response.json();
    } catch (error) {
      console.error('API Request Error:', error);
      throw error; // Передаем ошибку дальше, чтобы ее мог обработать вызывающий код
    }
  }

  // Создаем объект window.api, если он еще не существует
  if (!window.api) {
    window.api = {};
  }

  // --- GET-запросы ---

  window.api.getUsers = () => {
    return request('/users');
  };

  window.api.getTodos = () => {
    return request('/todos');
  };

  window.api.getPosts = () => {
    return request('/posts');
  };

  window.api.getComments = () => {
    return request('/comments');
  };

  // --- POST-запрос  ---

  /**
   * Добавляет новый комментарий
   * @param {object} commentData - Объект комментария { postId, name, email, body }
   * @returns {Promise<object>} - Возвращает сохраненный объект комментария (с новым ID)
   */
  window.api.addComment = (commentData) => {
    return request('/comments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify(commentData),
    });
    // jsonplaceholder вернет { ...commentData, id: 501 }
  };
  

})();
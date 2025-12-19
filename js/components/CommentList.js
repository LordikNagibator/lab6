/**
 * Обработчик отправки формы нового комментария
 * @param {Event} event - Событие отправки формы
 * @param {number} postId - ID поста, к которому добавляется комментарий
 */
async function handleAddComment(event, postId) {
  event.preventDefault(); // Предотвращаем перезагрузку страницы
  const form = event.target;
  
  // Находим инпуты внутри формы
  const nameInput = form.querySelector('input[name="name"]');
  const emailInput = form.querySelector('input[name="email"]');
  const bodyInput = form.querySelector('textarea[name="body"]');
  const submitButton = form.querySelector('button[type="submit"]');

  // Простая валидация
  if (!nameInput.value || !emailInput.value || !bodyInput.value) {
    console.warn('Пожалуйста, заполните все поля.'); 
    return;
  }

  // Создаем объект нового комментария
  const newComment = {
    postId: postId,
    name: nameInput.value,
    email: emailInput.value,
    body: bodyInput.value,
  };

  // Блокируем кнопку на время отправки
  submitButton.disabled = true;
  submitButton.textContent = 'Отправка...';

  try {
    if (!window.api || typeof window.api.addComment !== 'function') {
        throw new Error('Функция window.api.addComment не найдена.');
    }

    const savedComment = await window.api.addComment(newComment);

    // Добавляем новый комментарий в локальный кэш
    // (jsonplaceholder возвращает id: 501, что уже хорошо)
    window.cachedComments.push(savedComment);

    // Очищаем поля формы
    nameInput.value = '';
    emailInput.value = '';
    bodyInput.value = '';

    // Перерисовываем приложение, чтобы отобразить новый комментарий
    window.renderApp();

  } catch (error) {
    console.error('Не удалось добавить комментарий:', error);
    // Сообщаем пользователю об ошибке
  } finally {
    // В любом случае разблокируем кнопку
    submitButton.disabled = false;
    submitButton.textContent = 'Отправить';
  }
}

/**
 * Компонент формы для добавления комментария
 * @param {number} postId - ID поста
 * @returns {HTMLElement}
 */
function CommentFormComponent(postId) {
  return createElement('form', {
      className: 'comment-form',
      // Назначаем обработчик на событие onsubmit
      onsubmit: (e) => handleAddComment(e, postId)
    },
    createElement('h3', {}, 'Добавить комментарий'),
    createElement('input', { 
      type: 'text', 
      name: 'name', 
      placeholder: 'Ваше имя', 
      className: 'form-input' 
    }),
    createElement('input', { 
      type: 'email', 
      name: 'email', 
      placeholder: 'Ваш Email', 
      className: 'form-input' 
    }),
    createElement('textarea', { 
      name: 'body', 
      placeholder: 'Ваш комментарий...', 
      className: 'form-textarea' 
    }),
    createElement('button', { 
      type: 'submit', 
      className: 'form-button' 
    }, 'Отправить')
  );
}

/**
 * Компонент списка комментариев
 * @param {number} postId - ID поста
 * @returns {HTMLElement}
 */
function CommentListComponent(postId) {
  const comments = window.cachedComments?.filter(c => c.postId === postId) || [];
  const filtered = comments.filter(c =>
    !window.searchQuery ||
    c.name.toLowerCase().includes(window.searchQuery) ||
    c.body.toLowerCase().includes(window.searchQuery)
  );

  // Создаем контейнер для всего блока комментариев
  return createElement('div', { className: 'comment-list-container' },
    createElement('h2', {}, 'Комментарии'),
    
    // Сначала рендерим форму добавления
    CommentFormComponent(postId), 

    // Затем рендерим список существующих комментариев
    createElement('div', { className: 'comment-list' },
      ...filtered.map(comment => createElement('div', { className: 'comment-card' },
        createElement('h4', {}, comment.name),
        createElement('p', {}, comment.body),
        createElement('small', {}, comment.email)
      ))
    )
  );
}
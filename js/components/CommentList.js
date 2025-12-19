/**
 * Обработчик отправки формы комментария
 */
async function handleAddComment(event, postId) {
  event.preventDefault();
  const form = event.target;
  const nameInput = form.querySelector('[name="name"]');
  const emailInput = form.querySelector('[name="email"]');
  const bodyInput = form.querySelector('[name="body"]');
  const submitButton = form.querySelector('button[type="submit"]');

  // Сброс ошибок
  [nameInput, emailInput, bodyInput].forEach(el => el.classList.remove('error'));

  // Валидация
  let isValid = true;
  if (!nameInput.value.trim()) { nameInput.classList.add('error'); isValid = false; }
  if (!bodyInput.value.trim()) { bodyInput.classList.add('error'); isValid = false; }
  
  // Проверка Email (наличие @ и точки)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    emailInput.classList.add('error');
    isValid = false;
  }

  if (!isValid) return;

  submitButton.disabled = true;
  submitButton.textContent = 'Отправка...';

  try {
    const newComment = {
      postId,
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      body: bodyInput.value.trim()
    };

    const savedComment = await window.api.addComment(newComment);
    window.cachedComments.push(savedComment);
    
    form.reset();
    window.renderApp();
  } catch (error) {
    console.error('Ошибка:', error);
    alert('Не удалось отправить комментарий');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Отправить';
  }
}

function CommentFormComponent(postId) {
  return createElement('form', {
      className: 'comment-form',
      onsubmit: (e) => handleAddComment(e, postId)
    },
    createElement('h3', {}, 'Оставить комментарий'),
    createElement('input', { type: 'text', name: 'name', placeholder: 'Ваше имя', className: 'form-input' }),
    createElement('input', { type: 'text', name: 'email', placeholder: 'Email (example@mail.com)', className: 'form-input' }),
    createElement('textarea', { name: 'body', placeholder: 'Текст комментария...', className: 'form-textarea' }),
    createElement('button', { type: 'submit', className: 'form-button' }, 'Отправить')
  );
}

function CommentListComponent(postId) {
  const comments = (window.cachedComments || []).filter(c => c.postId === postId);
  
  const filtered = comments.filter(c =>
    !window.searchQuery ||
    c.name.toLowerCase().includes(window.searchQuery) ||
    c.body.toLowerCase().includes(window.searchQuery)
  );

  return createElement('div', { className: 'comment-list-container' },
    createElement('h2', {}, 'Комментарии'),
    CommentFormComponent(postId),
    createElement('div', { className: 'comment-list' },
      filtered.length ? filtered.map(comment => createElement('div', { className: 'comment-card' },
        createElement('h4', {}, comment.name),
        createElement('p', {}, comment.body),
        createElement('small', {}, `От: ${comment.email}`)
      )) : createElement('p', { style: 'padding: 20px; color: #666;' }, 'Комментариев пока нет.')
    )
  );
}
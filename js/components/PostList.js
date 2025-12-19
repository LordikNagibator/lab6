/**
 * Компонент списка постов
 * @param {number} userId - ID владельца постов
 */
function PostListComponent(userId) {
  const allPosts = [...storage.getPosts(), ...(window.cachedPosts || [])];
  const posts = allPosts.filter(p => p.userId === userId);
  
  // Фильтрация по поисковому запросу
  const filtered = posts.filter(p =>
    !window.searchQuery ||
    p.title.toLowerCase().includes(window.searchQuery) ||
    p.body.toLowerCase().includes(window.searchQuery)
  );

  return createElement('div', { className: 'post-list' },
    createElement('h2', {}, 'Посты пользователя'),
    createElement('button', { 
      className: 'btn-add', 
      onclick: () => showAddPostForm(userId) 
    }, 'Добавить пост'),
    
    createElement('div', { className: 'posts-container' },
      ...filtered.map(post => createElement('div', { className: 'post-card' },
        createElement('h3', {}, post.title),
        createElement('p', {}, post.body),
        createElement('button', {
          className: 'btn-comment',
          onclick: () => navigate('#users#posts#comments', post.id)
        }, 'Комментарии')
      ))
    )
  );
}

/**
 * Модальное окно создания поста с валидацией
 */
function showAddPostForm(userId) {
  const modal = createElement('div', { className: 'modal' },
    createElement('div', { className: 'modal-content' },
      createElement('h3', {}, 'Новый пост'),
      
      // Поле заголовка
      createElement('input', { 
        id: 'new-post-title', 
        placeholder: 'Заголовок', 
        type: 'text',
        className: 'form-input'
      }),
      
      // Поле текста
      createElement('textarea', { 
        id: 'new-post-body', 
        placeholder: 'Содержание поста',
        className: 'form-textarea'
      }),
      
      createElement('div', { className: 'modal-actions', style: 'margin-top:15px;' },
        createElement('button', {
          className: 'btn-nav',
          onclick: () => {
            const titleEl = document.getElementById('new-post-title');
            const bodyEl = document.getElementById('new-post-body');
            const title = titleEl.value.trim();
            const body = bodyEl.value.trim();

            // Простая визуальная валидация
            let isValid = true;
            [titleEl, bodyEl].forEach(el => el.classList.remove('error'));

            if (!title) { titleEl.classList.add('error'); isValid = false; }
            if (!body) { bodyEl.classList.add('error'); isValid = false; }

            if (isValid) {
              storage.addPost({ userId, title, body });
              modal.remove();
              window.renderApp();
            }
          }
        }, 'Сохранить'),
        createElement('button', { 
          className: 'btn-nav btn-delete',
          onclick: () => modal.remove() 
        }, 'Отмена')
      )
    )
  );
  document.body.appendChild(modal);
  setTimeout(() => document.getElementById('new-post-title')?.focus(), 100);
}
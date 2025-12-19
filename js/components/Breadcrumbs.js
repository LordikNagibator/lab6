function Breadcrumbs(currentHash) {
  // Разбираем строку
  const parts = currentHash.replace(/^#/, '').split('#').filter(p => p);
  
  const items = [];
  let builtHash = '';

  parts.forEach((part, index) => {
    builtHash += (index === 0 ? '#' : '#') + part;
    
    const route = ROUTES.find(r => r.hash === builtHash);
    let name = route?.name || part;

    // Если это ID (число), делаем его понятным
    if (!isNaN(part)) {
      name = `ID: ${part}`;
    } else {

      const translations = {
        'users': 'Пользователи',
        'posts': 'Посты',
        'comments': 'Комментарии',
        'todos': 'Задачи'
      };
      name = translations[part] || name;
    }

    items.push({ name, hash: builtHash });
  });

  // Кнопка назад
  const backButton = items.length > 1 ? createElement('button', {
    className: 'btn-nav',
    onclick: () => {
      const parentHash = items[items.length - 2].hash;
      navigate(parentHash);
    }
  }, '← Назад') : null;

  return createElement('nav', { className: 'breadcrumbs' },
    createElement('div', { style: 'display: flex; align-items: center; gap: 8px;' },
      backButton,
      // Ссылка на "Главную" всегда первая
      createElement('a', { 
        href: '#users', 
        onclick: (e) => { e.preventDefault(); navigate('#users'); } 
      }, 'Главная'),
      
      ...items.map((item, i) => createElement('span', { style: 'display: flex; align-items: center; gap: 8px;' },
        createElement('span', { style: 'color: #ccc' }, '/'),
        createElement('a', {
          href: item.hash,
          style: i === items.length - 1 ? 'color: #6c757d; pointer-events: none; text-decoration: none;' : '',
          onclick: (e) => {
            e.preventDefault();
            if (i !== items.length - 1) navigate(item.hash);
          }
        }, item.name)
      ))
    )
  );
}
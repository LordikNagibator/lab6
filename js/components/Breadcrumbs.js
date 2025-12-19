function Breadcrumbs(currentHash) {
  const cleanHash = currentHash.startsWith('#') ? currentHash.slice(1) : currentHash;
  const parts = cleanHash.split('/').filter(p => p); 
  
  const items = [{ name: 'Главная', hash: '#users' }];
  let cumulativeHash = '';

  parts.forEach(part => {
    cumulativeHash += `/${part}`;
    // Ищем имя маршрута в ROUTES или форматируем ID
    const route = ROUTES.find(r => r.hash === '#' + cumulativeHash);
    let name = route?.name || part;
    if (!isNaN(part)) name = `ID: ${part}`;
    
    items.push({ name, hash: '#' + cumulativeHash });
  });

  // Кнопка назад
  const backButton = items.length > 1 ? createElement('button', {
    className: 'btn-nav',
    onclick: () => window.history.back()
  }, '← Назад') : null;

  return createElement('nav', { className: 'breadcrumbs' },
    createElement('div', {},
      backButton,
      ...items.map((item, i) =>
        createElement('span', { style: 'display: flex; align-items: center;' },
          i > 0 ? createElement('span', { style: 'margin: 0 8px; color: #ccc' }, '/') : '',
          createElement('a', {
            href: item.hash,
            style: i === items.length - 1 ? 'color: #6c757d; pointer-events: none;' : '', 
            onclick: e => { 
              if (i === items.length - 1) return;
              e.preventDefault(); 
              navigate(item.hash); 
            }
          }, item.name)
        )
      )
    )
  );
}
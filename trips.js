createMenu();
injectAuthNav();

const tripsGrid = document.getElementById('tripsGrid');
tripsGrid.innerHTML = trips.map(t => `
  <article class="trip-card">
    <div class="cover"><img src="${t.image}" alt="${escapeHtml(t.title)}"></div>
    <div class="body">
      <div class="pill-row">
        ${t.areas.map(a => `<span class="pill">${a}</span>`).join('')}
      </div>
      <h3>${t.title}</h3>
      <p>${t.description}</p>
      <div class="meta">
        <span>${t.steps.length} محطات</span>
        <span>${t.subtitle}</span>
      </div>
      <div class="card-actions" style="margin-top:16px">
        <a class="link-btn primary" href="trip.html?id=${t.id}">تفاصيل الرحلة</a>
      </div>
    </div>
  </article>
`).join('');

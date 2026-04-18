createMenu();
injectAuthNav();
bindModal();

const areaFilter = document.getElementById('areaFilter');
const typeFilter = document.getElementById('typeFilter');
const venueSearch = document.getElementById('venueSearch');
const grid = document.getElementById('allVenuesGrid');

areaFilter.innerHTML = `<option value="all">كل المناطق</option>${areas.map(a => `<option value="${a.id}">${a.name}</option>`).join('')}`;

function typeLabel(type){
  return type === 'restaurants' ? 'مطعم' : type === 'cafes' ? 'كافيه' : 'متحف / معلم';
}

function render(){
  let list = flattenVenues();
  const areaValue = areaFilter.value;
  const typeValue = typeFilter.value;
  const q = (venueSearch.value || '').trim().toLowerCase();

  if(areaValue !== 'all') list = list.filter(v => v.areaId === areaValue);
  if(typeValue !== 'all') list = list.filter(v => v.type === typeValue);
  if(q) list = list.filter(v => JSON.stringify(v).toLowerCase().includes(q));

  grid.innerHTML = list.length ? list.map(v => `
    <article class="place-card">
      <div class="cover"><img src="${v.image}" alt="${escapeHtml(v.name)}"></div>
      <div class="body">
        <div class="pill-row">
          <span class="pill">${v.areaName}</span>
          <span class="pill">${typeLabel(v.type)}</span>
          ${v.rating && v.rating !== '—' ? `<span class="pill rating">⭐ ${v.rating}</span>` : ''}
        </div>
        <h3>${v.name}</h3>
        <p class="desc">مصنف ضمن ${v.areaCategory} داخل منطقة ${v.areaName}.</p>
        <div class="card-actions">
          <a class="link-btn primary" target="_blank" rel="noopener" href="${v.map}">فتح الموقع</a>
          <a class="link-btn" href="area.html?id=${v.areaId}">صفحة المنطقة</a>
          <button class="link-btn preview-btn" data-src="${v.image}" data-title="${escapeHtml(v.name)}">الصورة</button>
        </div>
      </div>
    </article>
  `).join('') : `<div class="empty-state">لا توجد نتائج مطابقة للفلتر الحالي.</div>`;

  document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.onclick = () => openImageModal(btn.dataset.src, btn.dataset.title);
  });
}

[areaFilter, typeFilter].forEach(el => el.addEventListener('change', render));
venueSearch.addEventListener('input', render);
render();

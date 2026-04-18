createMenu();
injectAuthNav();
bindModal();

const area = getAreaById(new URLSearchParams(location.search).get('id'));
const mount = document.getElementById('areaPage');

function venueLabel(type){
  if(type === 'restaurants') return 'مطعم';
  if(type === 'cafes') return 'كافيه';
  return 'متحف / معلم';
}

function renderPlaces(items, type){
  return items.length ? `
    <div class="places-grid">
      ${items.map(item => `
        <article class="place-card">
          <div class="cover"><img src="${item.image}" alt="${escapeHtml(item.name)}"></div>
          <div class="body">
            <div class="pill-row">
              <span class="type">${venueLabel(type)}</span>
              ${item.rating && item.rating !== '—' ? `<span class="pill rating">⭐ ${item.rating}</span>` : ''}
            </div>
            <h3>${item.name}</h3>
            <p class="desc">مضاف داخل صفحة ${escapeHtml(item.areaName)} مع زر فتح مباشر للموقع على Google Maps.</p>
            <div class="card-actions">
              <a class="link-btn primary" target="_blank" rel="noopener" href="${item.map}">فتح الموقع</a>
              <button class="link-btn preview-btn" data-src="${item.image}" data-title="${escapeHtml(item.name)}">عرض الصورة</button>
            </div>
          </div>
        </article>
      `).join('')}
    </div>
  ` : `<div class="empty-state">لا توجد بيانات مضافة بعد في هذا القسم.</div>`;
}

if(!area){
  mount.innerHTML = `<section class="section"><div class="empty-state">المنطقة غير موجودة. ارجع إلى <a href="index.html">الرئيسية</a>.</div></section>`;
} else {
  document.title = `${area.name} - دليل عسير`;
  mount.innerHTML = `
    <section class="section">
      <div class="breadcrumbs">
        <a href="index.html">الرئيسية</a><span>←</span>
        <span>${area.category}</span><span>←</span>
        <strong>${area.name}</strong>
      </div>

      <div class="area-hero">
        <div class="info glass">
          <span class="section-kicker">ثالثًا: صفحة المنطقة</span>
          <h1 style="font-size:clamp(2rem,4vw,3.5rem);margin:14px 0 10px">${area.name}</h1>
          <p class="lead">${area.description}</p>
          <div class="facts" style="margin:18px 0 0">
            ${area.introFacts.map(f => `<span class="pill">${f}</span>`).join('')}
            <span class="pill">${area.venuesCount} أماكن</span>
          </div>
          <div class="card-actions" style="margin-top:20px">
            ${area.mainMap ? `<a class="link-btn primary" target="_blank" rel="noopener" href="${area.mainMap}">الموقع الرئيسي</a>` : ''}
            <a class="link-btn" href="trips.html">الرحلات الجاهزة</a>
            <a class="link-btn" href="explore.html">كل الأماكن</a>
          </div>
        </div>

        <div class="image">
          <img id="mainAreaImage" src="${area.cover || area.image}" alt="${escapeHtml(area.name)}">
          <div class="thumb-strip" id="areaThumbs">
            ${area.gallery.map((img, i) => `
              <button class="${i === 0 ? 'active' : ''}" data-src="${img}">
                <img src="${img}" alt="${escapeHtml(area.name)} ${i+1}">
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="split-head">
        <h2 class="subsection-title">📸 معرض الصور</h2>
        <span class="notice">صور محلية شغالة داخل المشروع</span>
      </div>
      <div class="gallery-grid">
        ${area.gallery.map((img, i) => `
          <div class="gallery-card preview-btn" data-src="${img}" data-title="${escapeHtml(area.name)} - صورة ${i+1}">
            <img src="${img}" alt="${escapeHtml(area.name)}">
            <span>عرض الصورة</span>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="section">
      <div class="split-head">
        <h2 class="subsection-title">🍽 المطاعم</h2>
        <span class="notice">الاسم + الموقع + التقييم</span>
      </div>
      ${renderPlaces(area.venues.restaurants, 'restaurants')}
    </section>

    <section class="section">
      <div class="split-head">
        <h2 class="subsection-title">☕ الكافيهات</h2>
        <span class="notice">أماكن القهوة والجلسات</span>
      </div>
      ${renderPlaces(area.venues.cafes, 'cafes')}
    </section>

    <section class="section">
      <div class="split-head">
        <h2 class="subsection-title">🏛 المتاحف والمعالم</h2>
        <span class="notice">تراث وثقافة أو معالم ومواقع</span>
      </div>
      ${renderPlaces(area.venues.museums, 'museums')}
    </section>
  `;

  const mainAreaImage = document.getElementById('mainAreaImage');
  const thumbButtons = [...document.querySelectorAll('#areaThumbs button')];
  thumbButtons.forEach((btn, i) => {
    if(i === 0 && area.cover){ btn.classList.remove('active'); }
    btn.addEventListener('click', () => {
      mainAreaImage.src = btn.dataset.src;
      thumbButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.onclick = () => openImageModal(btn.dataset.src, btn.dataset.title);
  });
}

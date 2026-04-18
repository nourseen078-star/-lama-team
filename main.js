createMenu();
injectAuthNav();
bindModal();

const categoriesGrid = document.getElementById('categoriesGrid');
const areasGrid = document.getElementById('areasGrid');
const suggestionCard = document.getElementById('suggestionCard');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const highlightsGrid = document.getElementById('highlightsGrid');

document.getElementById('areasCount').textContent = areas.length;
document.getElementById('venuesCount').textContent = totalVenues();
document.getElementById('tripsCount').textContent = trips.length;

categoriesGrid.innerHTML = categories.map(c => `
  <article class="category-card">
    <img class="bg" src="${c.image}" alt="${escapeHtml(c.title)}">
    <div class="layer"></div>
    <div class="inner">
      <div class="emoji">${c.title.split(' ')[0]}</div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <div class="card-actions" style="margin-top:14px">
        ${c.filter === 'ready'
          ? `<a class="link-btn primary" href="trips.html">عرض الرحلات</a>`
          : `<a class="link-btn" href="#areas" data-filter="${c.filter}">استكشف القسم</a>`}
      </div>
    </div>
  </article>
`).join('');

highlightsGrid.innerHTML = homeHighlights.map(item => `
  <article class="highlight-card">
    <span class="badge">${item.icon}</span>
    <strong>${item.title}</strong>
    <p>${item.text}</p>
  </article>
`).join('');

document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', e => {
    categoryFilter.value = e.currentTarget.dataset.filter;
    renderAreas();
  });
});

function areaCard(a){
  return `
    <article class="area-card">
      <div class="cover"><img src="${a.image}" alt="${escapeHtml(a.name)}" loading="lazy"></div>
      <div class="body">
        <div class="pill-row">
          <span class="pill">${a.category}</span>
          <span class="pill">${a.emoji}</span>
          <span class="pill">${a.venuesCount} أماكن</span>
        </div>
        <h3>${a.name}</h3>
        <p>${a.short}</p>
        <div class="card-actions" style="margin-top:16px">
          <a class="link-btn primary" href="area.html?id=${a.id}">فتح الصفحة</a>
          <button class="link-btn preview-btn" data-src="${a.image}" data-title="${escapeHtml(a.name)}">معاينة الصورة</button>
        </div>
      </div>
    </article>
  `;
}

function renderAreas(){
  const q = (searchInput.value || '').trim().toLowerCase();
  const f = categoryFilter.value;
  let list = areas.filter(a => f === 'all' || a.category === f || a.secondaryCategory === f);

  if(q){
    list = list.filter(a => JSON.stringify(a).toLowerCase().includes(q));
  }

  areasGrid.innerHTML = list.length
    ? list.map(areaCard).join('')
    : `<div class="empty-state">لا توجد نتائج مطابقة حاليًا.</div>`;

  document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.onclick = () => openImageModal(btn.dataset.src, btn.dataset.title);
  });
}

function renderSuggestion(){
  const trip = trips[Math.floor(Math.random() * trips.length)];
  suggestionCard.innerHTML = `
    <article class="suggestion-card">
      <div class="content">
        <span class="badge">اقتراح اليوم</span>
        <h3 style="font-size:2rem;margin:14px 0 10px">${trip.title}</h3>
        <p>${trip.description}</p>
        <div class="pill-row" style="margin-top:14px">
          ${trip.areas.map(a => `<span class="pill">${a}</span>`).join('')}
          <span class="pill">${trip.steps.length} محطات</span>
        </div>
        <div class="card-actions" style="margin-top:18px">
          <a class="link-btn primary" href="trip.html?id=${trip.id}">فتح تفاصيل الرحلة</a>
          <a class="link-btn" href="trips.html">كل الرحلات</a>
        </div>
      </div>
      <div class="image"><img src="${trip.image}" alt="${escapeHtml(trip.title)}"></div>
    </article>
  `;
}

const slides = [...document.querySelectorAll('.hero-slide')];
const thumbsWrap = document.getElementById('heroThumbs');
const heroTitle = document.getElementById('heroSlideTitle');
const heroText = document.getElementById('heroSlideText');
let currentSlide = 0;

thumbsWrap.innerHTML = heroSlides.map((slide, i) => `
  <button class="${i===0 ? 'active' : ''}" data-slide="${i}">
    <img src="${slide.image}" alt="${escapeHtml(slide.title)}">
  </button>
`).join('');

const thumbButtons = [...thumbsWrap.querySelectorAll('button')];

function setHeroSlide(index){
  currentSlide = index;
  slides.forEach((img, i) => img.classList.toggle('active', i === index));
  thumbButtons.forEach((btn, i) => btn.classList.toggle('active', i === index));
  heroTitle.textContent = heroSlides[index].title;
  heroText.textContent = heroSlides[index].text;
}

thumbButtons.forEach(btn => btn.addEventListener('click', () => setHeroSlide(Number(btn.dataset.slide))));
setInterval(() => setHeroSlide((currentSlide + 1) % heroSlides.length), 4500);

searchInput.addEventListener('input', renderAreas);
categoryFilter.addEventListener('change', renderAreas);
document.getElementById('refreshSuggestion').addEventListener('click', renderSuggestion);

renderAreas();
renderSuggestion();

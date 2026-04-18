createMenu();
bindModal();

const appRoot = document.getElementById('appRoot');
const mainNav = document.getElementById('mainNav');
const topHeader = document.getElementById('topHeader');
const brandTitle = document.getElementById('brandTitle');
const brandSubtitle = document.getElementById('brandSubtitle');

function routeHash(){
  const raw = (location.hash || '#home').replace(/^#/, '');
  const [name, value=''] = raw.split('=');
  return { name: name || 'home', value: decodeURIComponent(value) };
}

function setMeta(title, subtitle='نسخة صفحة واحدة - HTML / CSS / JavaScript', compact=false){
  document.title = title + ' - دليل عسير';
  brandTitle.textContent = title;
  brandSubtitle.textContent = subtitle;
  topHeader.classList.toggle('compact', compact);
}

function renderNav(){
  const user = getAuthUser();
  const {name} = routeHash();
  const link = (hash, label, key) => `<a class="${name===key ? 'active' : ''}" href="${hash}">${label}</a>`;
  mainNav.innerHTML = `
    ${link('#home','الرئيسية','home')}
    ${link('#explore','استكشاف','explore')}
    ${link('#trips','الرحلات','trips')}
    ${link('#login', user ? `مرحبًا، ${escapeHtml(user.name)}` : 'تسجيل الدخول','login')}
    ${user ? '<button type="button" class="btn logout-btn" id="logoutBtn">تسجيل خروج</button>' : ''}
  `;
  document.getElementById('logoutBtn')?.addEventListener('click', ()=>{
    clearAuthUser();
    location.hash = '#home';
    renderApp();
  });
}

function typeLabel(type){
  return type === 'restaurants' ? 'مطعم' : type === 'cafes' ? 'كافيه' : 'متحف / معلم';
}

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
          <a class="link-btn primary" href="#area=${a.id}">فتح الصفحة</a>
          <button class="link-btn preview-btn" data-src="${a.image}" data-title="${escapeHtml(a.name)}">معاينة الصورة</button>
        </div>
      </div>
    </article>
  `;
}

function placeCard(v){
  return `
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
          <a class="link-btn" href="#area=${v.areaId}">صفحة المنطقة</a>
          <button class="link-btn preview-btn" data-src="${v.image}" data-title="${escapeHtml(v.name)}">الصورة</button>
        </div>
      </div>
    </article>
  `;
}

function tripCard(t){
  return `
    <article class="trip-card">
      <div class="cover"><img src="${t.image}" alt="${escapeHtml(t.title)}"></div>
      <div class="body">
        <div class="pill-row">${t.areas.map(a => `<span class="pill">${a}</span>`).join('')}</div>
        <h3>${t.title}</h3>
        <p>${t.description}</p>
        <div class="meta"><span>${t.steps.length} محطات</span><span>${t.subtitle}</span></div>
        <div class="card-actions" style="margin-top:16px"><a class="link-btn primary" href="#trip=${t.id}">تفاصيل الرحلة</a></div>
      </div>
    </article>
  `;
}

function hookPreviewButtons(){
  document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.onclick = () => openImageModal(btn.dataset.src, btn.dataset.title);
  });
}

function renderHome(){
  setMeta('دليل عسير السياحي','نسخة صفحة واحدة - الصفحة الرئيسية');
  appRoot.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">🟢 الصفحة الرئيسية</span>
        <h1>اكتشف <span>عسير</span> بشكل نظيف ومنظم</h1>
        <p>هذه نسخة صفحة واحدة فقط من الموقع، وتحافظ على نفس الألوان والستايل والصور وروابط Google Maps وتسجيل الدخول المحلي، وتناسب الرفع على GitHub Pages بسهولة أكبر.</p>
        <div class="hero-actions">
          <a class="btn primary" href="#home">ابدأ الاستكشاف</a>
          <a class="btn secondary" href="#trips">الرحلات الجاهزة</a>
          <a class="btn secondary" href="#explore">كل الأماكن</a>
        </div>
        <div class="stats-row">
          <div class="stat glass"><strong>${areas.length}</strong><span>منطقة</span></div>
          <div class="stat glass"><strong>${totalVenues()}</strong><span>مكان مضاف</span></div>
          <div class="stat glass"><strong>${trips.length}</strong><span>رحلة جاهزة</span></div>
          <div class="stat glass"><strong>Hash Router</strong><span>صفحة واحدة</span></div>
        </div>
      </div>
      <div class="hero-visual glass">
        ${heroSlides.map((s,i)=>`<img class="${i===0?'active ':''}hero-slide" src="${s.image}" alt="${escapeHtml(s.title)}">`).join('')}
        <div class="hero-overlay">
          <span class="badge" id="heroSlideTitle">${heroSlides[0].title}</span>
          <p class="copy" id="heroSlideText" style="margin:12px 0 0">${heroSlides[0].text}</p>
          <div class="hero-thumbs" id="heroThumbs">
            ${heroSlides.map((slide, i) => `<button class="${i===0 ? 'active' : ''}" data-slide="${i}"><img src="${slide.image}" alt="${escapeHtml(slide.title)}"></button>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div><span class="section-kicker">تنقل سريع</span><h2>أهم الصفحات داخل نفس الـ index</h2></div>
        <p>التنقل الآن يتم داخل نفس الصفحة بدل ملفات متعددة، وده أسهل في GitHub Pages.</p>
      </div>
      <div class="quick-links">
        <a class="info-card" href="#explore"><strong>استكشاف شامل</strong><p>كل المطاعم والكافيهات والمتاحف والمعالم في عرض واحد.</p></a>
        <a class="info-card" href="#trips"><strong>رحلات اليوم الواحد</strong><p>خطط جاهزة بخطوات وروابط واضحة.</p></a>
        <a class="info-card" href="#area=soudah"><strong>صفحة السودة</strong><p>قمم، إطلالات، صور، وكافيهات شغالة.</p></a>
        <a class="info-card" href="#area=rijal-almaa"><strong>صفحة رجال ألمع</strong><p>تراث وثقافة وصور القرية والمعالم.</p></a>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div><span class="section-kicker">الأقسام الرئيسية</span><h2>التصنيفات</h2></div>
        <p>نفس التصنيف الذي طلبته: طبيعة وجبال، تراث وثقافة، مدن وحياة، بحار، ورحلات جاهزة.</p>
      </div>
      <div class="categories-grid">${categories.map(c => `
        <article class="category-card">
          <img class="bg" src="${c.image}" alt="${escapeHtml(c.title)}">
          <div class="layer"></div>
          <div class="inner">
            <div class="emoji">${c.title.split(' ')[0]}</div>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
            <div class="card-actions" style="margin-top:14px">
              ${c.filter === 'ready'
                ? `<a class="link-btn primary" href="#trips">عرض الرحلات</a>`
                : `<button class="link-btn home-filter-btn" data-filter="${c.filter}">استكشف القسم</button>`}
            </div>
          </div>
        </article>
      `).join('')}</div>
    </section>

    <section class="section">
      <div class="section-head">
        <div><span class="section-kicker">صور وتمهيد</span><h2>لمحة بصرية عن عسير</h2></div>
        <p>تم استخدام صورك الحقيقية داخل الموقع لتظهر الصفحة بشكل فعلي وليس مجرد رسومات.</p>
      </div>
      <div class="highlights-grid">${homeHighlights.map(item => `
        <article class="highlight-card"><span class="badge">${item.icon}</span><strong>${item.title}</strong><p>${item.text}</p></article>
      `).join('')}</div>
    </section>

    <section class="section">
      <div class="section-head">
        <div><span class="section-kicker">🗺 تصنيف المناطق</span><h2>المناطق</h2></div>
        <div class="toolbar">
          <div class="search-box glass"><input type="search" id="homeSearchInput" placeholder="ابحث عن منطقة أو نشاط..."></div>
          <div class="select-box glass">
            <select id="homeCategoryFilter">
              <option value="all">كل التصنيفات</option>
              <option value="طبيعة وجبال">طبيعة وجبال</option>
              <option value="تراث وثقافة">تراث وثقافة</option>
              <option value="مدن وحياة">مدن وحياة</option>
              <option value="بحار">بحار</option>
            </select>
          </div>
        </div>
      </div>
      <div class="areas-grid" id="homeAreasGrid"></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div><span class="section-kicker">📌 اقتراح اليوم</span><h2>رحلة مقترحة</h2></div>
        <button class="btn secondary" id="refreshSuggestion">اقتراح جديد</button>
      </div>
      <div id="suggestionCard"></div>
    </section>
  `;

  const slides = [...document.querySelectorAll('.hero-slide')];
  const thumbButtons = [...document.querySelectorAll('#heroThumbs button')];
  const heroTitle = document.getElementById('heroSlideTitle');
  const heroText = document.getElementById('heroSlideText');
  let currentSlide = 0;
  function setHeroSlide(index){
    currentSlide = index;
    slides.forEach((img, i) => img.classList.toggle('active', i === index));
    thumbButtons.forEach((btn, i) => btn.classList.toggle('active', i === index));
    heroTitle.textContent = heroSlides[index].title;
    heroText.textContent = heroSlides[index].text;
  }
  thumbButtons.forEach(btn => btn.addEventListener('click', () => setHeroSlide(Number(btn.dataset.slide))));
  if(window.homeSliderTimer) clearInterval(window.homeSliderTimer);
  window.homeSliderTimer = setInterval(() => setHeroSlide((currentSlide + 1) % heroSlides.length), 4500);

  const searchInput = document.getElementById('homeSearchInput');
  const categoryFilter = document.getElementById('homeCategoryFilter');
  const grid = document.getElementById('homeAreasGrid');
  function renderAreasHome(){
    const q = (searchInput.value || '').trim().toLowerCase();
    const f = categoryFilter.value;
    let list = areas.filter(a => f === 'all' || a.category === f || a.secondaryCategory === f);
    if(q) list = list.filter(a => JSON.stringify(a).toLowerCase().includes(q));
    grid.innerHTML = list.length ? list.map(areaCard).join('') : `<div class="empty-state">لا توجد نتائج مطابقة حاليًا.</div>`;
    hookPreviewButtons();
  }
  searchInput.addEventListener('input', renderAreasHome);
  categoryFilter.addEventListener('change', renderAreasHome);
  document.querySelectorAll('.home-filter-btn').forEach(btn=> btn.addEventListener('click', ()=>{ categoryFilter.value = btn.dataset.filter; renderAreasHome(); window.scrollTo({top: grid.offsetTop-130, behavior:'smooth'}); }));
  renderAreasHome();

  function renderSuggestion(){
    const trip = trips[Math.floor(Math.random() * trips.length)];
    document.getElementById('suggestionCard').innerHTML = `
      <article class="suggestion-card">
        <div class="content">
          <span class="badge">اقتراح اليوم</span>
          <h3 style="font-size:2rem;margin:14px 0 10px">${trip.title}</h3>
          <p>${trip.description}</p>
          <div class="pill-row" style="margin-top:14px">${trip.areas.map(a => `<span class="pill">${a}</span>`).join('')}<span class="pill">${trip.steps.length} محطات</span></div>
          <div class="card-actions" style="margin-top:18px">
            <a class="link-btn primary" href="#trip=${trip.id}">فتح تفاصيل الرحلة</a>
            <a class="link-btn" href="#trips">كل الرحلات</a>
          </div>
        </div>
        <div class="image"><img src="${trip.image}" alt="${escapeHtml(trip.title)}"></div>
      </article>`;
  }
  document.getElementById('refreshSuggestion').addEventListener('click', renderSuggestion);
  renderSuggestion();
  hookPreviewButtons();
}

function renderExplore(){
  setMeta('استكشاف شامل','كل المطاعم والكافيهات والمتاحف والمعالم في صفحة واحدة', true);
  appRoot.innerHTML = `
    <section class="section">
      <div class="section-head">
        <div><span class="section-kicker">قاعدة البيانات</span><h1>استكشاف المطاعم والكافيهات والمتاحف والمعالم</h1></div>
        <p>فلترة حسب المنطقة أو النوع، مع صفحة المنطقة ورابط Google Maps لكل مكان.</p>
      </div>
      <div class="toolbar">
        <div class="search-box glass"><input id="venueSearch" type="search" placeholder="ابحث باسم المكان..."></div>
        <div class="select-box glass"><select id="areaFilter"></select></div>
        <div class="select-box glass"><select id="typeFilter"><option value="all">كل الأنواع</option><option value="restaurants">مطاعم</option><option value="cafes">كافيهات</option><option value="museums">متاحف ومعالم</option></select></div>
      </div>
    </section>
    <section class="section"><div class="places-grid" id="allVenuesGrid"></div></section>
  `;
  const areaFilter = document.getElementById('areaFilter');
  const typeFilter = document.getElementById('typeFilter');
  const venueSearch = document.getElementById('venueSearch');
  const grid = document.getElementById('allVenuesGrid');
  areaFilter.innerHTML = `<option value="all">كل المناطق</option>${areas.map(a => `<option value="${a.id}">${a.name}</option>`).join('')}`;
  function render(){
    let list = flattenVenues();
    const areaValue = areaFilter.value;
    const typeValue = typeFilter.value;
    const q = (venueSearch.value || '').trim().toLowerCase();
    if(areaValue !== 'all') list = list.filter(v => v.areaId === areaValue);
    if(typeValue !== 'all') list = list.filter(v => v.type === typeValue);
    if(q) list = list.filter(v => JSON.stringify(v).toLowerCase().includes(q));
    grid.innerHTML = list.length ? list.map(placeCard).join('') : `<div class="empty-state">لا توجد نتائج مطابقة للفلتر الحالي.</div>`;
    hookPreviewButtons();
  }
  [areaFilter, typeFilter].forEach(el => el.addEventListener('change', render));
  venueSearch.addEventListener('input', render);
  render();
}

function renderTrips(){
  setMeta('الرحلات الجاهزة','أمثلة يوم كامل بخطوات واضحة', true);
  appRoot.innerHTML = `
    <section class="section">
      <div class="section-head"><div><span class="section-kicker">سادسًا: الرحلات الجاهزة</span><h1>اختر رحلتك المناسبة</h1></div><p>توجد رحلات للجبال والتراث والمدينة والبحر، وكل رحلة لها صفحة مستقلة داخل نفس الـ index.</p></div>
      <div class="trips-grid">${trips.map(tripCard).join('')}</div>
    </section>
  `;
}

function renderTrip(id){
  const trip = getTripById(id);
  if(!trip){ appRoot.innerHTML = `<section class="section"><div class="empty-state">الرحلة غير موجودة. ارجع إلى <a href="#trips">كل الرحلات</a>.</div></section>`; return; }
  setMeta(trip.title,'خطة واضحة بخطوات يوم كامل', true);
  appRoot.innerHTML = `
    <section class="section">
      <div class="breadcrumbs"><a href="#home">الرئيسية</a><span>←</span><a href="#trips">الرحلات</a><span>←</span><strong>${trip.title}</strong></div>
      <div class="trip-hero">
        <div class="info glass">
          <span class="section-kicker">رحلة جاهزة</span>
          <h1 style="font-size:clamp(2rem,4vw,3.5rem);margin:14px 0 10px">${trip.title}</h1>
          <p class="lead">${trip.description}</p>
          <div class="pill-row" style="margin-top:16px">${trip.areas.map(a => `<span class="pill">${a}</span>`).join('')}<span class="pill">${trip.steps.length} محطات</span></div>
          <div class="card-actions" style="margin-top:20px"><a class="link-btn primary" href="#trips">العودة للرحلات</a></div>
        </div>
        <div class="image"><img src="${trip.image}" alt="${escapeHtml(trip.title)}"></div>
      </div>
    </section>
    <section class="section">
      <div class="split-head"><h2 class="subsection-title">🧭 مسار الرحلة</h2><span class="notice">كل محطة فيها زر فتح الموقع</span></div>
      <div class="timeline-grid">${trip.steps.map((s,i)=>`
        <article class="timeline-card"><div class="step-icon">${s.icon}</div><span class="badge">محطة ${i+1}</span><h3>${s.title}</h3><p>${s.text}</p><div class="card-actions" style="margin-top:16px"><a class="link-btn primary" target="_blank" rel="noopener" href="${s.map}">فتح الموقع</a></div></article>
      `).join('')}</div>
    </section>
  `;
}

function renderArea(id){
  const area = getAreaById(id);
  const renderPlaces = (items, type) => items.length ? `
    <div class="places-grid">${items.map(item => `
      <article class="place-card">
        <div class="cover"><img src="${item.image}" alt="${escapeHtml(item.name)}"></div>
        <div class="body">
          <div class="pill-row"><span class="type">${typeLabel(type)}</span>${item.rating && item.rating !== '—' ? `<span class="pill rating">⭐ ${item.rating}</span>` : ''}</div>
          <h3>${item.name}</h3>
          <p class="desc">مضاف داخل صفحة ${escapeHtml(item.areaName)} مع زر فتح مباشر للموقع على Google Maps.</p>
          <div class="card-actions"><a class="link-btn primary" target="_blank" rel="noopener" href="${item.map}">فتح الموقع</a><button class="link-btn preview-btn" data-src="${item.image}" data-title="${escapeHtml(item.name)}">عرض الصورة</button></div>
        </div>
      </article>
    `).join('')}</div>` : `<div class="empty-state">لا توجد بيانات مضافة بعد في هذا القسم.</div>`;

  if(!area){ appRoot.innerHTML = `<section class="section"><div class="empty-state">المنطقة غير موجودة. ارجع إلى <a href="#home">الرئيسية</a>.</div></section>`; return; }
  setMeta(area.name,'صورة + وصف + مطاعم + كافيهات + متاحف', true);
  appRoot.innerHTML = `
    <section class="section">
      <div class="breadcrumbs"><a href="#home">الرئيسية</a><span>←</span><span>${area.category}</span><span>←</span><strong>${area.name}</strong></div>
      <div class="area-hero">
        <div class="info glass">
          <span class="section-kicker">صفحة المنطقة</span>
          <h1 style="font-size:clamp(2rem,4vw,3.5rem);margin:14px 0 10px">${area.name}</h1>
          <p class="lead">${area.description}</p>
          <div class="facts" style="margin:18px 0 0">${area.introFacts.map(f => `<span class="pill">${f}</span>`).join('')}<span class="pill">${area.venuesCount} أماكن</span></div>
          <div class="card-actions" style="margin-top:20px">${area.mainMap ? `<a class="link-btn primary" target="_blank" rel="noopener" href="${area.mainMap}">الموقع الرئيسي</a>` : ''}<a class="link-btn" href="#trips">الرحلات الجاهزة</a><a class="link-btn" href="#explore">كل الأماكن</a></div>
        </div>
        <div class="image">
          <img id="mainAreaImage" src="${area.cover || area.image}" alt="${escapeHtml(area.name)}">
          <div class="thumb-strip" id="areaThumbs">${area.gallery.map((img,i)=>`<button class="${i===0 ? 'active' : ''}" data-src="${img}"><img src="${img}" alt="${escapeHtml(area.name)} ${i+1}"></button>`).join('')}</div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="split-head"><h2 class="subsection-title">📸 معرض الصور</h2><span class="notice">صور محلية شغالة داخل المشروع</span></div>
      <div class="gallery-grid">${area.gallery.map((img,i)=>`<div class="gallery-card preview-btn" data-src="${img}" data-title="${escapeHtml(area.name)} - صورة ${i+1}"><img src="${img}" alt="${escapeHtml(area.name)}"><span>عرض الصورة</span></div>`).join('')}</div>
    </section>

    <section class="section"><div class="split-head"><h2 class="subsection-title">🍽 المطاعم</h2><span class="notice">الاسم + الموقع + التقييم</span></div>${renderPlaces(area.venues.restaurants,'restaurants')}</section>
    <section class="section"><div class="split-head"><h2 class="subsection-title">☕ الكافيهات</h2><span class="notice">أماكن القهوة والجلسات</span></div>${renderPlaces(area.venues.cafes,'cafes')}</section>
    <section class="section"><div class="split-head"><h2 class="subsection-title">🏛 المتاحف والمعالم</h2><span class="notice">تراث وثقافة أو معالم ومواقع</span></div>${renderPlaces(area.venues.museums,'museums')}</section>
  `;
  const mainAreaImage = document.getElementById('mainAreaImage');
  const thumbButtons = [...document.querySelectorAll('#areaThumbs button')];
  thumbButtons.forEach(btn => btn.addEventListener('click', () => {
    mainAreaImage.src = btn.dataset.src;
    thumbButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }));
  hookPreviewButtons();
}

function renderLogin(){
  setMeta('تسجيل الدخول','واجهة دخول داخل نفس الصفحة', true);
  appRoot.innerHTML = `
    <section class="section auth-page">
      <div class="auth-showcase glass">
        <img src="assets/photos/asir-hero-1.png" alt="عسير">
        <div class="overlay"><div><span class="section-kicker">بوابة الدخول</span><h2 style="font-size:2.2rem;margin:14px 0 10px">ادخل إلى دليل عسير السياحي</h2><p class="copy" style="max-width:560px">تمت إضافة شاشة دخول متناسقة مع تصميم الموقع الأصلي، مع الحفاظ على الخلفيات والصور والهوية البصرية نفسها.</p></div></div>
      </div>
      <div class="auth-card glass">
        <span class="badge">تسجيل دخول آمن</span>
        <h1>أهلاً بك</h1>
        <p>اكتب بيانات الدخول للمتابعة. تم تفعيل تحقق على البريد الإلكتروني وكلمة المرور مع رسائل واضحة للمستخدم.</p>
        <div class="auth-note" style="margin-top:18px"><span>ℹ️</span><div><strong style="display:block;margin-bottom:6px;color:#fff">بيانات تجريبية للتشغيل</strong><span>البريد: admin@asirguide.com</span><br><span>كلمة المرور: Asir@123</span></div></div>
        <form class="auth-form" id="loginForm" novalidate>
          <div class="form-group"><label for="email">البريد الإلكتروني</label><div class="input-shell"><span>📧</span><input id="email" name="email" type="email" placeholder="example@email.com" autocomplete="email"></div><span class="input-hint">أدخل بريدًا إلكترونيًا بصيغة صحيحة.</span><span class="field-error" data-error-for="email"></span></div>
          <div class="form-group"><label for="password">كلمة المرور</label><div class="input-shell"><span>🔒</span><input id="password" name="password" type="password" placeholder="أدخل كلمة المرور" autocomplete="current-password"><button class="toggle-password" type="button" id="togglePassword">إظهار</button></div><span class="input-hint">يجب أن تكون كلمة المرور 6 أحرف على الأقل.</span><span class="field-error" data-error-for="password"></span></div>
          <div id="formMessage" class="form-message"></div>
          <div class="actions-row"><button class="btn primary" type="submit">دخول</button><a class="btn secondary" href="#home">العودة للرئيسية</a></div>
        </form>
      </div>
    </section>
  `;

  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const messageBox = document.getElementById('formMessage');
  const passwordToggle = document.getElementById('togglePassword');
  const setFieldError = (inputId, message='') => {
    const error = document.querySelector(`[data-error-for="${inputId}"]`);
    if(!error) return;
    error.textContent = message;
    error.classList.toggle('show', Boolean(message));
  };
  const setFormMessage = (message, type='error') => {
    messageBox.textContent = message;
    messageBox.className = `form-message show ${type}`;
  };
  const clearFormMessage = () => {
    messageBox.textContent = '';
    messageBox.className = 'form-message';
  };
  const validateForm = () => {
    let ok = true;
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    setFieldError('email'); setFieldError('password'); clearFormMessage();
    if(!email){ setFieldError('email', 'من فضلك أدخل البريد الإلكتروني.'); ok = false; }
    else if(!validateEmail(email)){ setFieldError('email', 'صيغة البريد الإلكتروني غير صحيحة.'); ok = false; }
    if(!password){ setFieldError('password', 'من فضلك أدخل كلمة المرور.'); ok = false; }
    else if(password.length < 6){ setFieldError('password', 'كلمة المرور يجب ألا تقل عن 6 أحرف.'); ok = false; }
    return ok;
  };
  passwordToggle?.addEventListener('click', () => {
    const hidden = passwordInput.type === 'password';
    passwordInput.type = hidden ? 'text' : 'password';
    passwordToggle.textContent = hidden ? 'إخفاء' : 'إظهار';
  });
  [emailInput, passwordInput].forEach(input => input.addEventListener('input', () => { setFieldError(input.id); clearFormMessage(); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    if(!validateForm()) return;
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value.trim();
    if(email !== 'admin@asirguide.com' || password !== 'Asir@123'){
      setFormMessage('بيانات الدخول غير صحيحة. جرّب البريد وكلمة المرور التجريبيين الموضحين بالصفحة.', 'error');
      return;
    }
    setAuthUser({ name: 'مستخدم عسير', email, loggedAt: new Date().toISOString() });
    setFormMessage('تم تسجيل الدخول بنجاح. سيتم تحويلك إلى الصفحة الرئيسية.', 'success');
    setTimeout(() => { location.hash = '#home'; renderApp(); }, 700);
  });
}

function renderApp(){
  renderNav();
  const {name, value} = routeHash();
  if(name === 'explore') return renderExplore();
  if(name === 'trips') return renderTrips();
  if(name === 'trip') return renderTrip(value);
  if(name === 'area') return renderArea(value);
  if(name === 'login') return renderLogin();
  return renderHome();
}

window.addEventListener('hashchange', renderApp);
renderApp();

createMenu();
injectAuthNav();

const trip = getTripById(new URLSearchParams(location.search).get('id'));
const mount = document.getElementById('tripPage');

if(!trip){
  mount.innerHTML = `<section class="section"><div class="empty-state">الرحلة غير موجودة. ارجع إلى <a href="trips.html">كل الرحلات</a>.</div></section>`;
} else {
  document.title = `${trip.title} - دليل عسير`;
  mount.innerHTML = `
    <section class="section">
      <div class="breadcrumbs">
        <a href="index.html">الرئيسية</a><span>←</span>
        <a href="trips.html">الرحلات</a><span>←</span>
        <strong>${trip.title}</strong>
      </div>

      <div class="trip-hero">
        <div class="info glass">
          <span class="section-kicker">رحلة جاهزة</span>
          <h1 style="font-size:clamp(2rem,4vw,3.5rem);margin:14px 0 10px">${trip.title}</h1>
          <p class="lead">${trip.description}</p>
          <div class="pill-row" style="margin-top:16px">
            ${trip.areas.map(a => `<span class="pill">${a}</span>`).join('')}
            <span class="pill">${trip.steps.length} محطات</span>
          </div>
          <div class="card-actions" style="margin-top:20px">
            <a class="link-btn primary" href="trips.html">العودة للرحلات</a>
          </div>
        </div>
        <div class="image"><img src="${trip.image}" alt="${escapeHtml(trip.title)}"></div>
      </div>
    </section>

    <section class="section">
      <div class="split-head">
        <h2 class="subsection-title">🧭 مسار الرحلة</h2>
        <span class="notice">كل محطة فيها زر فتح الموقع</span>
      </div>
      <div class="timeline-grid">
        ${trip.steps.map((s, i) => `
          <article class="timeline-card">
            <div class="step-icon">${s.icon}</div>
            <span class="badge">محطة ${i+1}</span>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
            <div class="card-actions" style="margin-top:16px">
              <a class="link-btn primary" target="_blank" rel="noopener" href="${s.map}">فتح الموقع</a>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  `;
}

// Render engine
let currentScene = 0;

function renderNav() {
  const nav = document.getElementById('nav');
  nav.innerHTML = SCENES.map((s, i) =>
    `<button class="nav-btn${i === currentScene ? ' active' : ''}" onclick="switchScene(${i})">${s.icon} ${s.tab}</button>`
  ).join('');
}

function renderDetail(d) {
  let h = '';
  h += `<div class="detail-section"><div class="detail-label">🔧 核心技术</div><div class="detail-text">${d.tech}</div></div>`;
  h += `<div class="detail-section"><div class="detail-label">💼 商业模式</div><div class="detail-text">${d.model}</div></div>`;
  h += `<div class="detail-row">`;
  h += `<div class="detail-section detail-half"><div class="detail-label">✅ 优势</div><ul class="detail-list pros">`;
  d.pros.forEach(p => { h += `<li>${p}</li>`; });
  h += `</ul></div>`;
  h += `<div class="detail-section detail-half"><div class="detail-label">⚠️ 劣势/风险</div><ul class="detail-list cons">`;
  d.cons.forEach(c => { h += `<li>${c}</li>`; });
  h += `</ul></div></div>`;
  h += `<div class="detail-meta">`;
  h += `<span class="meta-item">👥 ${d.users}</span>`;
  h += `<span class="meta-item">📅 ${d.founded}</span>`;
  h += `<span class="meta-item">⛓️ ${d.chain}</span>`;
  h += `</div>`;
  return h;
}

function renderScene(s) {
  let html = `<div class="scene active">`;
  html += `<div class="scene-header">
    <div class="scene-icon">${s.icon}</div>
    <div class="scene-title">${s.title}</div>
    <div class="scene-desc">${s.desc}</div>
  </div>`;
  html += `<div class="section-label">核心流程</div><div class="workflow">`;
  s.workflow.forEach((step, i) => {
    if (i > 0) html += `<span class="wf-arrow">→</span>`;
    html += `<span class="wf-step">${step}</span>`;
  });
  html += `</div>`;
  html += `<div class="section-label">关键特征</div><div class="key-points">`;
  s.keyPoints.forEach(kp => {
    html += `<div class="kp">
      <div class="kp-icon">${kp.icon}</div>
      <div class="kp-title">${kp.title}</div>
      <div class="kp-text">${kp.text}</div>
    </div>`;
  });
  html += `</div>`;
  html += `<div class="section-label">代表产品（${s.products.length}）</div><div class="products-grid">`;
  s.products.forEach((p, idx) => {
    const cardId = `card-${s.id}-${idx}`;
    html += `<div class="product-card" id="${cardId}">
      <div class="pc-head">
        <div class="pc-logo" style="background:${p.logoColor}22;color:${p.logoColor}">${p.logo}</div>
        <div><span class="pc-name">${p.url ? `<a href="${p.url}" target="_blank" rel="noopener">${p.name} ↗</a>` : p.name}</span><span class="pc-tag" style="background:${p.tagColor}22;color:${p.tagColor}">${p.tag}</span></div>
      </div>
      <div class="pc-desc">${p.desc}</div>
      <div class="pc-features">${p.features.map(f => `<span class="pc-feat">${f}</span>`).join('')}</div>`;
    if (p.detail) {
      html += `<button class="detail-toggle" onclick="toggleDetail('${cardId}')" id="btn-${cardId}">📋 展开详细分析</button>`;
      html += `<div class="detail-panel" id="detail-${cardId}">${renderDetail(p.detail)}</div>`;
    }
    html += `</div>`;
  });
  html += `</div></div>`;
  return html;
}

function toggleDetail(cardId) {
  const panel = document.getElementById('detail-' + cardId);
  const btn = document.getElementById('btn-' + cardId);
  if (panel.classList.contains('open')) {
    panel.classList.remove('open');
    btn.textContent = '📋 展开详细分析';
  } else {
    panel.classList.add('open');
    btn.textContent = '📋 收起详细分析';
  }
}

function switchScene(idx) {
  currentScene = idx;
  renderNav();
  document.getElementById('content').innerHTML = renderScene(SCENES[idx]);
}

renderNav();
switchScene(0);

'use strict';

// Render Farming Tips cards on farming-tips.html
document.addEventListener('DOMContentLoaded', function () {
  const grid = document.getElementById('farming-tips-grid');
  if (!grid) return;

  FARMING_TIPS.forEach(function (tip) {
    const card = document.createElement('article');
    card.className = 'tip-card';

    const bullets = tip.guidance
      .map(function (item) {
        return '<li>✓ ' + escapeHtml(item) + '</li>';
      })
      .join('');

    card.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
        <div class="icon-circle" style="margin-bottom:0;" aria-hidden="true">${tip.icon}</div>
        <div>
          <h2 style="font-size:1.15rem;">${escapeHtml(tip.title)}</h2>
          <div class="text-green" style="font-size:0.84rem;font-weight:600;">${escapeHtml(tip.subtitle)}</div>
        </div>
      </div>
      <p class="text-muted" style="font-size:0.88rem;margin-bottom:12px;">${escapeHtml(tip.description)}</p>
      <ul class="bullet-list">${bullets}</ul>
    `;

    grid.appendChild(card);
  });
});

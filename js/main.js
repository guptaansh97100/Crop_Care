'use strict';

// Shared helper functions used across all pages

// Escape text before placing inside template strings to prevent HTML injection
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Replace broken images with a clean text fallback box
function handleImageError(imgElement, label) {
  const fallback = document.createElement('div');
  fallback.className = 'img-fallback';
  fallback.textContent = label || 'Image unavailable';
  imgElement.replaceWith(fallback);
}

// Build a reusable crop card element
function createCropCard(crop, isForest, isRemoveMode) {
  const saved = typeof isCropSaved === 'function' ? isCropSaved(crop.slug) : false;
  const card = document.createElement('article');
  card.className = isForest ? 'card card-forest' : 'card';

  const safeName = escapeHtml(crop.name);
  const safeCat = escapeHtml(crop.category);
  const safeDesc = escapeHtml(isRemoveMode ? crop.season : crop.shortDescription);
  const cropUrl = 'crop-details.html?crop=' + encodeURIComponent(crop.slug);

  const btnIcon = isRemoveMode ? '🗑' : saved ? '★' : '☆';
  const btnTitle = isRemoveMode ? 'Remove from Saved Crops' : saved ? 'Remove Bookmark' : 'Save Crop';
  const btnClass = !isRemoveMode && saved ? 'bookmark-btn saved' : 'bookmark-btn';

  card.innerHTML = `
    <div class="card-img-box">
      <a href="${cropUrl}">
        <img src="${escapeHtml(crop.image)}" alt="${safeName} crop">
      </a>
      <button type="button" class="${btnClass}" title="${btnTitle}" aria-label="${btnTitle} ${safeName}">${btnIcon}</button>
    </div>
    <div class="card-body">
      <div><span class="badge">${safeCat}</span></div>
      <h3><a href="${cropUrl}">${safeName}</a></h3>
      <p>${safeDesc}</p>
      <a href="${cropUrl}" class="card-link">View Details &rarr;</a>
    </div>
  `;

  const img = card.querySelector('img');
  img.addEventListener('error', function () {
    handleImageError(img, crop.name);
  });

  if (!isRemoveMode && typeof toggleBookmark === 'function') {
    const bmBtn = card.querySelector('.bookmark-btn');
    bmBtn.addEventListener('click', function () {
      const res = toggleBookmark(crop.slug);
      bmBtn.classList.toggle('saved', res.isSaved);
      bmBtn.textContent = res.isSaved ? '★' : '☆';
      bmBtn.title = res.isSaved ? 'Remove Bookmark' : 'Save Crop';
    });
  }

  return card;
}

// Build a reusable disease card element
function createDiseaseCard(disease, isForest) {
  const card = document.createElement('article');
  card.className = isForest ? 'card card-forest' : 'card';

  const safeName = escapeHtml(disease.name);
  const safeCrop = escapeHtml(disease.affectedCrop);
  const safeDesc = escapeHtml(disease.shortDescription);
  const diseaseUrl = 'disease-details.html?disease=' + encodeURIComponent(disease.slug);

  let sevClass = 'badge-low';
  if (disease.severity === 'High') sevClass = 'badge-high';
  else if (disease.severity === 'Medium') sevClass = 'badge-medium';

  card.innerHTML = `
    <div class="card-img-box">
      <a href="${diseaseUrl}">
        <img src="${escapeHtml(disease.image)}" alt="${safeName} on ${safeCrop}">
      </a>
      <span class="badge ${sevClass} badge-top-left">${escapeHtml(disease.severity)} Risk</span>
    </div>
    <div class="card-body">
      <div><span class="badge">${escapeHtml(disease.type)}</span></div>
      <h3><a href="${diseaseUrl}">${safeName}</a></h3>
      <div class="text-green" style="font-weight:600;font-size:0.85rem;margin-bottom:6px;${isForest ? 'color:#a8e87e;' : ''}">(${safeCrop})</div>
      <p>${safeDesc}</p>
      <a href="${diseaseUrl}" class="card-link">View Details &rarr;</a>
    </div>
  `;

  const img = card.querySelector('img');
  img.addEventListener('error', function () {
    handleImageError(img, disease.name);
  });

  return card;
}

// Setup mobile navigation toggle and dynamic footer year on every page
document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.textContent = isOpen ? '✕' : '☰';
    });
  }

  const yearSpan = document.getElementById('footer-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

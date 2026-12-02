'use strict';

// Key names used in browser Local Storage
const SAVED_CROPS_KEY = 'cropcare_saved_crops';

// Read saved crop slugs from Local Storage safely
function getSavedCrops() {
  try {
    const data = localStorage.getItem(SAVED_CROPS_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn('Could not read Local Storage:', error);
    return [];
  }
}

// Save crop slugs array to Local Storage
function saveCropsToStorage(slugs) {
  try {
    localStorage.setItem(SAVED_CROPS_KEY, JSON.stringify(slugs));
    return true;
  } catch (error) {
    console.warn('Could not write to Local Storage:', error);
    return false;
  }
}

function isCropSaved(slug) {
  return getSavedCrops().includes(slug);
}

// Add or remove a crop slug and update navbar badge
function toggleBookmark(slug) {
  const saved = getSavedCrops();
  let updated;

  if (saved.includes(slug)) {
    updated = saved.filter(function (item) {
      return item !== slug;
    });
  } else {
    updated = saved.concat([slug]);
  }

  const ok = saveCropsToStorage(updated);
  updateSavedBadge();
  return { ok: ok, isSaved: updated.includes(slug), count: updated.length };
}

function clearAllBookmarks() {
  const ok = saveCropsToStorage([]);
  updateSavedBadge();
  return ok;
}

// Update the saved count badge inside the navbar
function updateSavedBadge() {
  const badge = document.getElementById('nav-saved-badge');
  if (!badge) return;
  const count = getSavedCrops().length;
  badge.textContent = count;
  badge.hidden = count === 0;
}

// Render saved crops page if #saved-crops-grid is present
function renderSavedCropsPage() {
  const grid = document.getElementById('saved-crops-grid');
  const emptyBox = document.getElementById('saved-empty-state');
  const clearBtn = document.getElementById('clear-saved-btn');
  const warningBox = document.getElementById('storage-warning');
  if (!grid || !emptyBox) return;

  const savedSlugs = getSavedCrops();
  const savedList = CROPS.filter(function (crop) {
    return savedSlugs.includes(crop.slug);
  });

  grid.innerHTML = '';

  if (savedList.length === 0) {
    grid.hidden = true;
    emptyBox.hidden = false;
    if (clearBtn) clearBtn.hidden = true;
    return;
  }

  grid.hidden = false;
  emptyBox.hidden = true;
  if (clearBtn) {
    clearBtn.hidden = false;
    clearBtn.textContent = 'Clear All (' + savedList.length + ')';
  }

  savedList.forEach(function (crop) {
    const card = createCropCard(crop, false, true);
    const btn = card.querySelector('.bookmark-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        const res = toggleBookmark(crop.slug);
        if (!res.ok && warningBox) {
          warningBox.hidden = false;
          warningBox.textContent = 'Browser Local Storage is unavailable.';
        }
        renderSavedCropsPage();
      });
    }
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  updateSavedBadge();

  const clearBtn = document.getElementById('clear-saved-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      clearAllBookmarks();
      renderSavedCropsPage();
    });
  }

  renderSavedCropsPage();
});

'use strict';

// Explore Crops Page: live search and category filter for all 21 crops
document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.getElementById('crop-search');
  const filterWrap = document.getElementById('category-filters');
  const countText = document.getElementById('crop-count-text');
  const grid = document.getElementById('explore-crops-grid');
  const emptyBox = document.getElementById('explore-empty');
  const resetBtn = document.getElementById('reset-crops-btn');

  let selectedCategory = 'All';

  // Render category filter buttons from CROP_CATEGORIES array
  function renderCategoryButtons() {
    filterWrap.innerHTML = '';
    CROP_CATEGORIES.forEach(function (category) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = category;
      btn.className = selectedCategory === category ? 'btn btn-accent btn-sm' : 'btn btn-outline-light btn-sm';

      btn.addEventListener('click', function () {
        selectedCategory = category;
        renderCategoryButtons();
        renderCrops();
      });

      filterWrap.appendChild(btn);
    });
  }

  // Filter crops by search query and active category, then render cards
  function renderCrops() {
    const query = searchInput.value.trim().toLowerCase();

    const filtered = CROPS.filter(function (crop) {
      const matchesCat = selectedCategory === 'All' || crop.category === selectedCategory;
      const matchesSearch =
        crop.name.toLowerCase().includes(query) ||
        crop.scientificName.toLowerCase().includes(query) ||
        crop.category.toLowerCase().includes(query);
      return matchesCat && matchesSearch;
    });

    grid.innerHTML = '';
    countText.textContent = 'Showing ' + filtered.length + ' of ' + CROPS.length + ' crops';

    if (filtered.length === 0) {
      grid.hidden = true;
      emptyBox.hidden = false;
      return;
    }

    grid.hidden = false;
    emptyBox.hidden = true;

    filtered.map(function (crop) {
      const card = createCropCard(crop, true, false);
      grid.appendChild(card);
      return card;
    });
  }

  searchInput.addEventListener('input', renderCrops);

  resetBtn.addEventListener('click', function () {
    searchInput.value = '';
    selectedCategory = 'All';
    renderCategoryButtons();
    renderCrops();
  });

  renderCategoryButtons();
  renderCrops();
});

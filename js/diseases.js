'use strict';

// Disease Library Page: search + crop and severity filters
document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.getElementById('disease-search');
  const cropSelect = document.getElementById('disease-crop-filter');
  const severitySelect = document.getElementById('disease-severity-filter');
  const resetBtn = document.getElementById('reset-diseases-btn');
  const clearEmptyBtn = document.getElementById('clear-disease-filters');
  const countText = document.getElementById('disease-count-text');
  const grid = document.getElementById('disease-grid');
  const emptyBox = document.getElementById('disease-empty');

  // Fill crop dropdown alphabetically using unique crop names
  const cropNames = Array.from(
    new Set(
      CROPS.map(function (c) {
        return c.name;
      })
    )
  ).sort();

  cropNames.forEach(function (name) {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    cropSelect.appendChild(option);
  });

  function renderDiseases() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedCrop = cropSelect.value;
    const selectedSeverity = severitySelect.value;

    const filtered = DISEASES.filter(function (disease) {
      const matchesSearch =
        disease.name.toLowerCase().includes(query) ||
        disease.affectedCrop.toLowerCase().includes(query) ||
        disease.shortDescription.toLowerCase().includes(query);
      const matchesCrop = selectedCrop === 'All' || disease.affectedCrop === selectedCrop;
      const matchesSeverity = selectedSeverity === 'All' || disease.severity === selectedSeverity;
      return matchesSearch && matchesCrop && matchesSeverity;
    });

    grid.innerHTML = '';
    countText.textContent = 'Showing ' + filtered.length + ' of ' + DISEASES.length + ' diseases';

    if (filtered.length === 0) {
      grid.hidden = true;
      emptyBox.hidden = false;
      return;
    }

    grid.hidden = false;
    emptyBox.hidden = true;

    filtered.map(function (disease) {
      const card = createDiseaseCard(disease, true);
      grid.appendChild(card);
      return card;
    });
  }

  function resetAll() {
    searchInput.value = '';
    cropSelect.value = 'All';
    severitySelect.value = 'All';
    renderDiseases();
  }

  searchInput.addEventListener('input', renderDiseases);
  cropSelect.addEventListener('change', renderDiseases);
  severitySelect.addEventListener('change', renderDiseases);
  resetBtn.addEventListener('click', resetAll);
  clearEmptyBtn.addEventListener('click', resetAll);

  renderDiseases();
});

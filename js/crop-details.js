'use strict';

// Crop Details Page: reads ?crop=<slug> from URL and populates page elements
document.addEventListener('DOMContentLoaded', function () {
  const params = new URLSearchParams(window.location.search);
  const slug = (params.get('crop') || '').trim().toLowerCase();

  const crop = CROPS.find(function (item) {
    return item.slug === slug;
  });

  const contentBox = document.getElementById('crop-content');
  const notFoundBox = document.getElementById('crop-not-found');
  const notFoundMsg = document.getElementById('crop-not-found-msg');

  if (!crop) {
    document.title = 'Crop Not Found - CropCare';
    contentBox.hidden = true;
    notFoundBox.hidden = false;
    if (slug) {
      notFoundMsg.textContent = 'No crop information was found for "' + slug + '".';
    }
    return;
  }

  document.title = crop.name + ' - CropCare';
  document.getElementById('crop-category').textContent = crop.category;
  document.getElementById('crop-name').textContent = crop.name;
  document.getElementById('crop-scientific').textContent = '(' + crop.scientificName + ')';
  document.getElementById('crop-intro').textContent = crop.shortDescription;
  document.getElementById('crop-description').textContent = crop.description;
  document.getElementById('crop-season').textContent = crop.season;
  document.getElementById('crop-soil').textContent = crop.soil;
  document.getElementById('crop-temp').textContent = crop.temperature;
  document.getElementById('crop-irrigation').textContent = crop.irrigation;
  document.getElementById('crop-fertilizer').textContent = crop.fertilizerGuidance;

  const img = document.getElementById('crop-image');
  img.src = crop.image;
  img.alt = crop.name + ' crop';
  img.addEventListener('error', function () {
    handleImageError(img, crop.name);
  });

  // Bookmark button
  const saveBtn = document.getElementById('detail-save-btn');
  function updateSaveButton() {
    const saved = isCropSaved(crop.slug);
    saveBtn.textContent = saved ? '★ Saved' : '☆ Save Crop';
    saveBtn.className = saved ? 'btn btn-green btn-sm' : 'btn btn-outline-green btn-sm';
  }
  updateSaveButton();
  saveBtn.addEventListener('click', function () {
    toggleBookmark(crop.slug);
    updateSaveButton();
  });

  // Common Diseases list
  const diseasesList = document.getElementById('crop-diseases-list');
  const cropDiseases = DISEASES.filter(function (d) {
    return d.cropSlug === crop.slug || crop.commonDiseases.includes(d.slug);
  });

  if (cropDiseases.length === 0) {
    diseasesList.innerHTML = '<p class="text-muted">No diseases recorded for this crop yet.</p>';
  } else {
    cropDiseases.forEach(function (disease) {
      const link = document.createElement('a');
      link.href = 'disease-details.html?disease=' + encodeURIComponent(disease.slug);
      link.className = 'disease-link-item';
      link.innerHTML =
        '<div><strong>' + escapeHtml(disease.name) + '</strong>' +
        '<div class="text-muted" style="font-size:0.8rem;">' + escapeHtml(disease.type) + ' • ' + escapeHtml(disease.severity) + ' Risk</div></div>' +
        '<span class="text-green">&rarr;</span>';
      diseasesList.appendChild(link);
    });
  }

  // Farming Tips list
  const tipsList = document.getElementById('crop-tips-list');
  crop.farmingTips.forEach(function (tip) {
    const li = document.createElement('li');
    li.textContent = '✓ ' + tip;
    tipsList.appendChild(li);
  });

  // Related Crops grid
  const relatedGrid = document.getElementById('related-crops-grid');
  const related = CROPS.filter(function (c) {
    return crop.relatedSlugs.includes(c.slug);
  });
  related.forEach(function (rel) {
    relatedGrid.appendChild(createCropCard(rel, false, false));
  });
});

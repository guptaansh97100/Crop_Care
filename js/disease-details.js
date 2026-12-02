'use strict';

// Disease Details Page: reads ?disease=<slug> from URL and populates details
document.addEventListener('DOMContentLoaded', function () {
  const params = new URLSearchParams(window.location.search);
  const slug = (params.get('disease') || '').trim().toLowerCase();

  const disease = DISEASES.find(function (item) {
    return item.slug === slug;
  });

  const contentBox = document.getElementById('disease-content');
  const notFoundBox = document.getElementById('disease-not-found');
  const notFoundMsg = document.getElementById('disease-not-found-msg');

  if (!disease) {
    document.title = 'Disease Not Found - CropCare';
    contentBox.hidden = true;
    notFoundBox.hidden = false;
    if (slug) {
      notFoundMsg.textContent = 'No disease record was found for "' + slug + '".';
    }
    return;
  }

  document.title = disease.name + ' - CropCare';
  document.getElementById('disease-type').textContent = disease.type + ' Pathogen';

  const sevBadge = document.getElementById('disease-severity');
  sevBadge.textContent = disease.severity + ' Risk';
  if (disease.severity === 'High') sevBadge.className = 'badge badge-high';
  else if (disease.severity === 'Medium') sevBadge.className = 'badge badge-medium';
  else sevBadge.className = 'badge badge-low';

  document.getElementById('disease-name').textContent = disease.name;
  document.getElementById('disease-short').textContent = disease.shortDescription;
  document.getElementById('disease-desc').textContent = disease.description;

  const cropUrl = 'crop-details.html?crop=' + encodeURIComponent(disease.cropSlug);
  const cropLink = document.getElementById('disease-crop-link');
  cropLink.textContent = disease.affectedCrop;
  cropLink.href = cropUrl;

  const guideBtn = document.getElementById('view-crop-guide-btn');
  guideBtn.textContent = 'View ' + disease.affectedCrop + ' Guide';
  guideBtn.href = cropUrl;

  const img = document.getElementById('disease-image');
  img.src = disease.image;
  img.alt = disease.affectedCrop + ' affected by ' + disease.name;
  img.addEventListener('error', function () {
    handleImageError(img, disease.name);
  });

  function fillList(elementId, items, prefix) {
    const ul = document.getElementById(elementId);
    items.forEach(function (text) {
      const li = document.createElement('li');
      li.textContent = prefix + text;
      ul.appendChild(li);
    });
  }

  fillList('disease-symptoms', disease.symptoms, '• ');
  fillList('disease-causes', disease.causes, '• ');
  fillList('disease-prevention', disease.prevention, '✓ ');
  fillList('disease-management', disease.management, '✓ ');

  const relatedGrid = document.getElementById('related-diseases-grid');
  const related = DISEASES.filter(function (d) {
    return disease.relatedSlugs.includes(d.slug);
  });
  related.forEach(function (rel) {
    relatedGrid.appendChild(createDiseaseCard(rel, false));
  });
});

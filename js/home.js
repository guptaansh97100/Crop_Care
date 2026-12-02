'use strict';

// Populate Featured Crops on index.html
document.addEventListener('DOMContentLoaded', function () {
  const grid = document.getElementById('featured-crops-grid');
  if (!grid) return;

  const featuredCrops = CROPS.filter(function (crop) {
    return crop.featured;
  });

  featuredCrops.forEach(function (crop) {
    const card = createCropCard(crop, false, false);
    const imgBox = card.querySelector('.card-img-box');
    if (imgBox) imgBox.classList.add('compact');
    grid.appendChild(card);
  });
});

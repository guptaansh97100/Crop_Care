# CropCare – B.Tech CSE Viva Preparation Notes

## 1. 30-Second Project Summary
> "CropCare is a responsive multi-page agricultural portal built strictly with HTML5, CSS3, and Vanilla JavaScript (ES6+), without React, Bootstrap, or a backend database. It provides cultivation guides for 21 crops, profiles for 24 crop diseases, 6 farming tip guides, real-time search and filtering, URL-parameter-based detail pages, client-side form validation, and browser Local Storage bookmarks."

---

## 2. File-by-File Overview
- **HTML Pages (10)**: `index.html`, `explore.html`, `crop-details.html`, `diseases.html`, `disease-details.html`, `farming-tips.html`, `saved-crops.html`, `about.html`, `contact.html`, `404.html`. Every page contains clean semantic `<header>`, `<main>`, and `<footer>` tags directly in HTML.
- **CSS3 (3)**: `css/style.css` (palette variables, grids, hero, forest section, footer), `css/components.css` (navbar, buttons, cards, badges, forms, alerts), `css/responsive.css` (media queries at 1024px, 880px, 767px, 480px).
- **JavaScript (10)**:
  - `data.js`: Static arrays `CROP_CATEGORIES`, `CROPS` (21), `DISEASES` (24), and `FARMING_TIPS` (6).
  - `bookmarks.js`: `localStorage` save/remove/clear functions + badge updater + Saved Crops page renderer.
  - `main.js`: `escapeHtml()`, `handleImageError()`, `createCropCard()`, `createDiseaseCard()`, mobile menu toggle, and dynamic footer year.
  - Page controllers: `home.js`, `explore.js`, `crop-details.js`, `diseases.js`, `disease-details.js`, `farming-tips.js`, `contact.js`.

---

## 3. Common Viva Q&A

**Q1. Is CropCare using Machine Learning (Supervised/Unsupervised) or Linear/Logistic Regression?**  
No. CropCare is a deterministic frontend information portal using HTML5, CSS3, and Vanilla JS. There is no ML training or photo prediction. Automated CNN leaf classification (Supervised Learning) is listed only under Future Scope.

**Q2. How do `crop-details.html` and `disease-details.html` work for 21 crops and 24 diseases?**  
Both read the URL query parameter using `new URLSearchParams(window.location.search)` (`?crop=tomato` or `?disease=early-blight`), match the object with `.find()`, and populate the HTML elements dynamically—or show a Not Found state if invalid.

**Q3. How are saved crops stored without a database?**  
`js/bookmarks.js` saves an array of crop slugs under `cropcare_saved_crops` in `window.localStorage` using `JSON.stringify()` and reads it back with `JSON.parse()` wrapped in `try/catch`.

**Q4. How do you prevent XSS when building cards with template strings?**  
`js/main.js` passes dynamic text through `escapeHtml()` (which uses `document.createElement('div').textContent`) before inserting into `innerHTML`, while detail pages assign values directly via `.textContent`.

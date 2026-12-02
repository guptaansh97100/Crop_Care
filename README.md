# CropCare – Crop Disease Information and Farming Guidance Portal

A clean, responsive, multi-page agriculture information website built using **only HTML5, CSS3, and Vanilla JavaScript (ES6+)**—with no frameworks, no libraries, no backend server, and no build step required.

---

## Features

- **Home Page (`index.html`)**: Agricultural hero section (*"Grow Better With CropCare"*), 4 feature cards, and 5 featured crop cards (*Tomato, Wheat, Rice, Maize, Potato*).
- **Explore 21 Crops (`explore.html`)**: All 21 crops with live search, category filter buttons (*All, Cereals, Pulses, Vegetables, Fruits, Others*), and bookmark toggles.
- **Dynamic Crop Details (`crop-details.html?crop=<slug>`)**: Loads scientific name, growing season, soil, temperature, irrigation, fertilizer guidance, linked diseases, farming tips, and related crops.
- **Disease Library (`diseases.html`)**: Search and filter 24 crop diseases by crop and severity level.
- **Dynamic Disease Details (`disease-details.html?disease=<slug>`)**: Shows observable symptoms, primary causes, prevention methods, basic management guidance, and related diseases.
- **Farming Tips (`farming-tips.html`)**: 6 topic cards (*Soil Health, Smart Irrigation, Seed Selection, Fertilizer Management, Crop Care, Sustainable Farming*).
- **Saved Crops (`saved-crops.html`)**: Browser `localStorage` bookmarks that persist across refreshes, with individual remove, Clear All, and empty state.
- **About (`about.html`) & Contact (`contact.html`)**: Objectives, technologies, limitations, coverage table, and JavaScript form validation.

---

## Project Structure

```text
CropCare/
├── index.html, explore.html, crop-details.html, diseases.html,
│   disease-details.html, farming-tips.html, saved-crops.html,
│   about.html, contact.html, 404.html
├── css/
│   ├── style.css            # Colors, typography, grids, hero, forest sections, footer
│   ├── components.css       # Navbar, buttons, cards, badges, forms, alerts, empty states
│   └── responsive.css       # Media queries for laptop, tablet, and mobile
├── js/
│   ├── data.js              # 21 crops, 24 diseases, 6 farming tips
│   ├── bookmarks.js         # Local Storage bookmark save/remove/render logic
│   ├── main.js              # Mobile menu toggle, footer year, escapeHtml, card builders
│   ├── home.js              # Featured crops rendering
│   ├── explore.js           # 21 crops search and category filter
│   ├── crop-details.js      # Reads ?crop= from URL and populates details
│   ├── diseases.js          # Disease search, crop & severity dropdown filters
│   ├── disease-details.js   # Reads ?disease= from URL and populates details
│   ├── farming-tips.js      # Farming tips card rendering
│   └── contact.js           # Regex-based client-side form validation
├── images/                  # All 21 crop images + theme/ banners
└── documentation/           # Diagrams, screenshots, test report, viva notes, GLA report
```

---

## How to Run Locally

1. Open the project folder in **VS Code**.
2. Right-click `index.html` and click **Open with Live Server** (or run `python -m http.server 5500` and open `http://127.0.0.1:5500/index.html`).

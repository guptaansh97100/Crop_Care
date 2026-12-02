# University Syllabus-to-Project Mapping (HTML5, CSS3 & Vanilla JavaScript)

This document maps topics from the university frontend syllabus to their exact implementation in **CropCare**.

> **Note on Bootstrap:** Per project specification, Bootstrap is **not** used. All layouts, grids, cards, forms, and mobile navigation are built with pure CSS3.

---

## 1. HTML5 Concepts

| Syllabus Topic | Implementation in CropCare | File(s) |
| :--- | :--- | :--- |
| Document Head & Charset | `<meta charset="UTF-8">`, `<meta name="viewport">`, `<meta name="description">`, `<title>`, `<script defer>` | All `.html` pages |
| Semantic HTML5 Landmarks | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` | `index.html`, `explore.html`, `js/main.js` |
| Headings, Paragraphs & Lists | `<h1>`–`<h3>` hierarchy, `<p>`, `<ul>`/`<li>` for nav links, farming tips, and disease lists | All HTML pages & `js/crop-details.js`, `js/disease-details.js` |
| HTML Tables | Crop Coverage Summary `<table>` (`<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`) | `about.html` |
| Forms & Dropdowns | `<form>`, `<input type="text/email/search">`, `<textarea>`, `<select>`, `<label for="...">` | `contact.html`, `diseases.html`, `explore.html` |
| HTML Entities & URL Encoding | `&rarr;`, `&larr;`, `&copy;`, `&#9776;`, and `encodeURIComponent()` for `?crop=` / `?disease=` | `index.html`, `js/main.js`, `js/crop-details.js` |
| Basic Security Practices | `escapeHtml()` helper + `.textContent` for dynamic text; `novalidate` paired with JS validation | `js/main.js`, `js/contact.js` |

---

## 2. CSS3 Concepts

| Syllabus Topic | Implementation in CropCare | File(s) |
| :--- | :--- | :--- |
| External Stylesheets & Variables | `:root` color tokens (`--primary-green`, `--dark-green`, `--light-green`, `--accent-green`) | `css/style.css` |
| Box Model & Reset | `* { box-sizing: border-box; margin: 0; padding: 0; }`, consistent padding, borders, and shadows | `css/style.css`, `css/components.css` |
| Flexbox & CSS Grid | `display: grid` (`.grid-2`, `.grid-3`, `.grid-4`, `.grid-5`, `.split-box`) and `display: flex` (navbar, cards) | `css/style.css`, `css/components.css` |
| Gradients & Backgrounds | `linear-gradient()` hero overlay, forest green backdrop, scenic banner overlay | `css/style.css` |
| Images & `object-fit` | `object-fit: cover` inside fixed-height `.card-img-box` and `aspect-ratio: 4 / 3` `.detail-image-box` | `css/components.css` |
| Pseudo-classes & Transitions | `:hover`, `:focus`, `::before` overlays, smooth `transition` on cards and buttons | `css/style.css`, `css/components.css` |
| Responsive Media Queries | `@media` breakpoints at `1024px`, `880px`, `767px`, and `480px` | `css/responsive.css` |

---

## 3. Vanilla JavaScript (ES6+) Concepts

| Syllabus Topic | Implementation in CropCare | File(s) |
| :--- | :--- | :--- |
| Strict Mode & Scope | `'use strict';` at top of every `.js` file; `const`/`let` block scope | All files in `js/` |
| Arrays, Objects & Methods | 21 crop objects & 24 disease objects; `.map()`, `.filter()`, `.find()`, `.includes()`, `Set` | `js/data.js`, `js/explore.js`, `js/diseases.js`, `js/crop-details.js` |
| Strings & Comparisons | `.trim()`, `.toLowerCase()`, `.includes()`, `.length` for search and validation | `js/explore.js`, `js/diseases.js`, `js/contact.js` |
| Conditions & `switch` / `if-else` | Severity badge classes (`High`/`Medium`/`Low`), empty states, and Not Found checks | `js/main.js`, `js/crop-details.js`, `js/disease-details.js` |
| Loops (`forEach`) | Rendering crop/disease cards, category buttons, tips, and dropdown options | `js/explore.js`, `js/diseases.js`, `js/farming-tips.js` |
| Error Handling (`try`/`catch`) | Safe `localStorage.getItem()` / `setItem()` and `JSON.parse()` handling | `js/bookmarks.js` |
| Events & DOM Manipulation | `DOMContentLoaded`, `addEventListener('click'/'input'/'change'/'submit'/'error')`, `createElement` | All files in `js/` |
| Regular Expressions | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` email validation in Contact form | `js/contact.js` |
| URL Parameters | `new URLSearchParams(window.location.search)` reading `?crop=` and `?disease=` | `js/crop-details.js`, `js/disease-details.js` |

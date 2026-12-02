# GLA UNIVERSITY, GREATER NOIDA
Greater Noida – 201310, Uttar Pradesh, India

# CropCare – Crop Disease Information and Farming Guidance Portal

A PROJECT REPORT  
Submitted in partial fulfilment of the requirements for the award of the degree of  
**BACHELOR OF TECHNOLOGY**  
in  
**COMPUTER SCIENCE & ENGINEERING**  
Specialization in `<Specialization>`

**Submitted By**  
`<FULL NAME OF STUDENT>`  
Roll No.: `<ROLL NUMBER>` | Enrollment No.: `<ENROLLMENT NUMBER>`

**Under the Supervision of**  
`<NAME OF FACULTY GUIDE>`  
`<Designation, Department>`  
GLA University, Greater Noida

SCHOOL / DEPARTMENT OF COMPUTER SCIENCE & ENGINEERING  
GLA UNIVERSITY, GREATER NOIDA – 201310  
`<MONTH, YEAR OF SUBMISSION>`

---

## CANDIDATE'S DECLARATION

I hereby certify that the work presented in this project report entitled **"CropCare – Crop Disease Information and Farming Guidance Portal"** submitted in partial fulfillment of the requirements for the award of the degree of B.Tech in `<Specialization>`, at the School/Department of Computer Science & Engineering, GLA University, Greater Noida, is an authentic record of my own work carried out from `<Month, Year of joining>` to `<Month, Year of submission>` under the supervision of `<Name of Guide, Designation, Department>`.

The matter presented in this report has not been submitted by me for the award of any other degree from this or any other institution.

Signature of Student: _________________________  
Name: `<FULL NAME OF STUDENT>`  
Date: `<DATE>`  

Signature of Guide/Supervisor: _________________________  
Name: `<NAME OF FACULTY GUIDE>`  
Date: `<DATE>`  

---

## ACKNOWLEDGEMENTS

I would like to express my sincere gratitude to my project guide `<NAME OF FACULTY GUIDE>`, `<Designation, Department>`, GLA University, Greater Noida, for their valuable guidance, encouragement, and constructive feedback throughout the development of this project. I am also thankful to the Head of Department and faculty members of the Department of Computer Science & Engineering for providing the academic foundation and technical environment required to complete this work. Finally, I extend my heartfelt gratitude to my family and peers for their continuous support during the design, implementation, and testing of CropCare.

`<FULL NAME OF STUDENT>`  
Roll No.: `<ROLL NUMBER>`

---

## ABSTRACT

Access to organized, reliable, and easy-to-navigate crop and plant-disease reference knowledge remains a major practical challenge for smallholder growers, agriculture students, and casual learners, who frequently rely on scattered bulletins, lengthy documents, or unverified web pages. **CropCare – Crop Disease Information and Farming Guidance Portal** addresses this gap by consolidating structured agricultural reference knowledge into a clean, responsive, client-side web portal built exclusively with standard HTML5, CSS3, and Vanilla JavaScript (ES6+), without relying on external frontend frameworks, backend servers, or databases. The portal organizes growing requirements for 21 major crops across five agricultural categories (Cereals, Pulses, Vegetables, Fruits, and Others) alongside 24 structured crop disease profiles covering observable symptoms, primary causes, prevention methods, and basic management practices. Interactive features include real-time crop and disease search, multi-criteria filtering by crop, pathogen type, and severity level, reusable URL-query-driven detail views (`crop-details.html?crop=` and `disease-details.html?disease=`), six farming guidance modules, a client-validated contact form using Regular Expressions, and persistent crop bookmarking backed by the browser Web Storage (`localStorage`) API. The completed website was verified through automated headless Google Chrome end-to-end testing across desktop (`1366×860`), tablet (`768×1024`), and mobile (`375×812`) viewports, achieving a 100% pass rate across all 15 functional and responsiveness test suites with zero console errors, zero broken images across all 21 crop assets, and zero horizontal overflow.

**Keywords:** CropCare, Crop Disease Information Portal, HTML5, CSS3, Vanilla JavaScript, Local Storage, Responsive Web Design

---

## TABLE OF CONTENTS

- Candidate's Declaration ...................................................... i
- Acknowledgements ............................................................ ii
- Abstract .................................................................... iii
- List of Figures ............................................................. iv
- List of Tables .............................................................. v
- Acronyms & Abbreviations .................................................... vi
- CHAPTER 1: Introduction ..................................................... 1
  - 1.1 Background and Motivation ............................................. 1
  - 1.2 Problem Statement ..................................................... 1
  - 1.3 Objectives ............................................................ 2
  - 1.4 Scope ................................................................. 2
  - 1.5 Organization of the Report ............................................ 3
- CHAPTER 2: Literature Review ................................................ 4
  - 2.1 Overview of Related Work .............................................. 4
  - 2.2 Comparative Analysis .................................................. 5
  - 2.3 Gap Analysis .......................................................... 5
- CHAPTER 3: System Analysis & Design ......................................... 6
  - 3.1 Requirement Analysis .................................................. 6
  - 3.2 System Architecture ................................................... 7
  - 3.3 Data Flow & Use Case Diagrams ......................................... 8
  - 3.4 Client-Side Data Design ............................................... 9
  - 3.5 Technology Stack ...................................................... 10
- CHAPTER 4: Implementation ................................................... 11
  - 4.1 Module Description .................................................... 11
  - 4.2 User Interface Design ................................................. 12
  - 4.3 Key Algorithms / Code Snippets ........................................ 14
- CHAPTER 5: Testing & Results ................................................ 16
  - 5.1 Testing Strategy ...................................................... 16
  - 5.2 Test Cases ............................................................ 16
  - 5.3 Results and Discussion ................................................ 18
  - 5.4 Performance Evaluation ................................................ 18
- CHAPTER 6: Conclusion & Future Scope ........................................ 19
  - 6.1 Conclusion ............................................................ 19
  - 6.2 Limitations ........................................................... 19
  - 6.3 Future Scope .......................................................... 20
- Appendix A: Setup Guide & Syllabus Mapping .................................. 21
- References .................................................................. 22

---

## LIST OF FIGURES

- Figure 3.1 – CropCare Client-Side System Architecture
- Figure 3.2 – CropCare Use Case Diagram
- Figure 3.3 – CropCare Level-1 Data Flow Diagram (DFD)
- Figure 4.1 – Home Page (`index.html`)
- Figure 4.2 – Explore 21 Crops Page (`explore.html`)
- Figure 4.3 – Dynamic Crop Details Page (`crop-details.html?crop=tomato`)
- Figure 4.4 – Disease Library Page (`diseases.html`)
- Figure 4.5 – Dynamic Disease Details Page (`disease-details.html?disease=early-blight`)
- Figure 4.6 – Farming Tips & Saved Crops Pages (`farming-tips.html`, `saved-crops.html`)
- Figure 4.7 – Mobile Responsive Home View (`375×812`)

---

## LIST OF TABLES

- Table 2.1 – Comparative Analysis of Existing Agricultural Platforms
- Table 3.1 – Technology Stack Justification
- Table 3.2 – Client-Side Data Schema (`CROPS`, `DISEASES`, `localStorage`)
- Table 5.1 – Functional and Responsive Test Case Results (`TC-01` to `TC-15`)

---

## ACRONYMS & ABBREVIATIONS

| Acronym | Full Form |
| :--- | :--- |
| AI | Artificial Intelligence |
| API | Application Programming Interface |
| CSS3 | Cascading Style Sheets Level 3 |
| DFD | Data Flow Diagram |
| DOM | Document Object Model |
| ES6+ | ECMAScript 2015 and Later |
| FAO | Food and Agriculture Organization of the United Nations |
| HTML5 | HyperText Markup Language Version 5 |
| HTTP | HyperText Transfer Protocol |
| ICT | Information and Communication Technology |
| JSON | JavaScript Object Notation |
| SRS | Software Requirements Specification |
| UI / UX | User Interface / User Experience |
| UML | Unified Modelling Language |
| URL | Uniform Resource Locator |

---

# CHAPTER 1: INTRODUCTION

## 1.1 Background and Motivation

Agriculture continues to support rural livelihoods and global food supply, yet crop losses caused by fungal, bacterial, viral, and oomycete diseases remain a persistent obstacle for growers. Smallholder farmers, agricultural students, and home growers frequently need fast, dependable reference information on ideal growing conditions (season, soil type, temperature, irrigation, and fertilizer balance) as well as early symptoms and preventive practices for common crop diseases.

While modern agricultural institutions publish valuable extension bulletins, farmers and learners often encounter information fragmented across long static PDFs, disconnected websites, or non-mobile-friendly portals. Bridging this accessibility gap through clean web engineering motivates the development of **CropCare**, a unified client-side agricultural information portal built using foundational web standards—HTML5, CSS3, and Vanilla JavaScript.

## 1.2 Problem Statement

Existing public agricultural reference materials are frequently scattered across unstandardized web pages and heavy documents that lack quick client-side search, multi-criteria disease filtering, responsive mobile navigation, and personal bookmarking for revisited crops. There is a clear need for a lightweight, zero-dependency web application that organizes crop cultivation guides, crop disease profiles, and practical farming tips into a single, intuitive interface capable of running directly in any modern web browser without requiring server infrastructure or mandatory user registration.

## 1.3 Objectives

- To analyse existing agricultural information portals and identify usability, structure, and accessibility shortcomings.
- To design a unified, agriculture-themed user interface using semantic HTML5 and modular CSS3 (custom variables, Flexbox, CSS Grid, and responsive media queries).
- To develop a complete multi-page Vanilla JavaScript (ES6+) web application covering 21 major crops and 24 crop diseases with real-time search, filtering, and URL-parameter-driven detail pages.
- To implement persistent crop bookmarking using the browser's `localStorage` Web API alongside client-side form validation.
- To test the completed website thoroughly across desktop, tablet, and mobile viewports and document the architecture, test outcomes, and syllabus alignment according to university standards.

## 1.4 Scope

**In Scope:** CropCare delivers 10 responsive HTML pages covering a Home showcase, an Explore Crops directory (all 21 crops with live search and 6 category filters), dynamic Crop Details (`crop-details.html?crop=<slug>`), a Disease Library (24 diseases with search and crop/type/severity filters), dynamic Disease Details (`disease-details.html?disease=<slug>`), Farming Tips (6 agricultural guides), Saved Crops (Local Storage persistence and empty states), an About & Dataset Coverage page, a client-validated Contact page, and a 404 fallback page.

**Out of Scope:** The current version does not include a backend server, database management system, user authentication, live weather APIs, automated email delivery, or AI/ML image-based disease diagnosis from uploaded photographs.

## 1.5 Organization of the Report

The remainder of this report is organized as follows. Chapter 2 presents a review of existing agricultural platforms and related literature. Chapter 3 covers system analysis, requirements, architecture, diagrams, and data design. Chapter 4 explains the module-level implementation and user interface. Chapter 5 discusses the testing strategy and observed verification results. Chapter 6 concludes with project achievements, current limitations, and future scope.

---

# CHAPTER 2: LITERATURE REVIEW

## 2.1 Overview of Related Work

Digital agricultural advisory and plant-health platforms have evolved considerably over the past decade as mobile and web technologies became more accessible. Joint strategic frameworks published by the Food and Agriculture Organization of the United Nations and the International Telecommunication Union emphasize structured ICT-enabled portals to deliver timely agronomic knowledge to smallholder communities (FAO & ITU 2016; FAO 2019).

In plant health knowledge dissemination, **Plantwise Knowledge Bank**, developed by CABI, aggregates open-access pest and disease factsheets to support plant clinic diagnostics and extension workers across developing countries (Leach & Hobbs 2013; Cameron et al. 2016). In India, government ICT initiatives such as the **mKisan** SMS/advisory portal (Ministry of Agriculture & Farmers Welfare) enable agricultural scientists and Krishi Vigyan Kendras to broadcast localized crop and weather advisories to registered farmers via mobile telephony.

Alongside informational repositories, computer vision research—initiated notably by Hughes and Salathé (2015) with the open-access PlantVillage image repository and expanded by Mohanty, Hughes, and Salathé (2016) using deep Convolutional Neural Networks—demonstrated that automated leaf-image classification can achieve high accuracy on controlled datasets. However, deep-learning diagnostic pipelines require GPU-backed servers, large model weights, and careful field calibration, whereas structured client-side reference portals remain immediately deployable for agricultural education and quick symptom lookup.

## 2.2 Comparative Analysis

| Author / Platform (Year) | Method / System | Strengths | Limitations |
| :--- | :--- | :--- | :--- |
| Leach & Hobbs (2013); Cameron et al. (2016) | Plantwise Knowledge Bank (Web + Plant Clinics) | Expert-curated factsheets and global plant health coverage | Designed primarily for trained plant doctors; complex navigation for beginners |
| Hughes & Salathé (2015); Mohanty et al. (2016) | PlantVillage Dataset & Deep CNN Classification | 54,306 labeled leaf images; 99.35% test accuracy in controlled conditions | Requires backend/ML inference infrastructure; accuracy drops on uncontrolled field photos |
| Ministry of Agriculture, India | mKisan Portal (SMS & Web Advisories) | Wide reach across rural feature phones; regional language advisories | Push-oriented SMS; lacks interactive crop/disease filtering and visual detail cards |
| **CropCare (Proposed)** | Client-Side HTML5/CSS3/Vanilla JS Web Portal | Zero-dependency, instant search/filtering, responsive UI, Local Storage bookmarks | Static bundled dataset; no backend database or automated image diagnosis |

## 2.3 Gap Analysis

Reviewing existing solutions reveals three practical gaps for students, small growers, and educational evaluation: (1) institutional portals often bury crop guidance inside downloadable PDFs rather than searchable, responsive cards; (2) AI diagnostic prototypes require heavy backend infrastructure beyond pure client-side web deployment; and (3) public informational sites rarely let visitors bookmark specific crops offline without creating user accounts. **CropCare** addresses these gaps directly by uniting 21 crops, 24 diseases, 6 farming guides, instant JavaScript search/filters, and Local Storage persistence inside a clean, framework-free static website.

---

# CHAPTER 3: SYSTEM ANALYSIS & DESIGN

## 3.1 Requirement Analysis

### 3.1.1 Functional Requirements
- **FR-01 Home Showcase:** Render hero introduction, 4 feature links, and 5 featured crops (`Tomato`, `Wheat`, `Rice`, `Maize`, `Potato`).
- **FR-02 Explore 21 Crops:** Display all 21 crops with live keyword search and 6 category filter pills (`All`, `Cereals`, `Pulses`, `Vegetables`, `Fruits`, `Others`).
- **FR-03 Dynamic Crop Details:** Read `?crop=<slug>` from the URL and display scientific name, growing requirements, fertilizer guidance, linked diseases, farming tips, and related crops.
- **FR-04 Disease Library & Filtering:** Search 24 diseases by keyword and filter simultaneously by affected crop, pathogen type, and severity level.
- **FR-05 Dynamic Disease Details:** Read `?disease=<slug>` and render symptoms, causes, prevention methods, management guidance, and related diseases.
- **FR-06 Farming Tips:** Present 6 practical agricultural guidance cards.
- **FR-07 Bookmark Persistence:** Save/remove crop slugs via `localStorage` and display saved items or an empty state on `saved-crops.html`.
- **FR-08 About Coverage & Contact Validation:** Render dataset coverage table on `about.html` and client-side Regex contact form validation on `contact.html`.

### 3.1.2 Non-Functional, Hardware & Software Requirements
- **Usability & Responsiveness:** Consistent green-and-white visual language across desktop (`1366px+`), tablet (`768px`), and mobile (`375px`) with zero horizontal overflow.
- **Performance & Reliability:** Instantaneous in-memory search/filtering (`< 50 ms`) and graceful `try/catch` fallbacks if `localStorage` or an image asset fails.
- **Hardware Requirements:** Any dual-core processor (1.5 GHz+), 2 GB RAM, < 20 MB storage, and screen width from `320px` upward.
- **Software Requirements:** Modern HTML5/CSS3/ES6+ browser (Chrome, Edge, Firefox, Safari) and any static file server (e.g., VS Code Live Server) or direct file opening.

## 3.2 System Architecture

CropCare follows a layered client-side architecture separating semantic markup (`*.html`), presentation rules (`css/`), application logic (`js/`), and static data/browser storage (`js/data.js` and `localStorage`).

![Figure 3.1 – CropCare Client-Side System Architecture](../diagrams/architecture-diagram.png)

## 3.3 Data Flow & Use Case Diagrams

The primary actor (*Visitor / Farmer / Student*) interacts with nine core use cases without login friction, while Level-1 DFD processes route search queries, URL slug lookups, Local Storage updates, and form validation cleanly.

![Figure 3.2 – CropCare Use Case Diagram](../diagrams/use-case-diagram.png)

![Figure 3.3 – CropCare Level-1 Data Flow Diagram](../diagrams/dfd-diagram.png)

## 3.4 Client-Side Data Design

Because CropCare operates strictly as a client-side frontend application with no backend server or relational database (DBMS), no Entity-Relationship (ER) database schema is required. Instead, structured data is maintained as ES6+ JavaScript object arrays in `js/data.js`, paired with `localStorage` key-value persistence:

| Store / Array | Key Fields | Purpose |
| :--- | :--- | :--- |
| `CROPS` (21 objects in `js/data.js`) | `id`, `slug`, `name`, `scientificName`, `category`, `image`, `featured`, `season`, `soil`, `temperature`, `irrigation`, `fertilizerGuidance`, `commonDiseases`, `farmingTips`, `relatedSlugs` | Drives Home featured crops, Explore 21 Crops, and Crop Details |
| `DISEASES` (24 objects in `js/data.js`) | `id`, `slug`, `name`, `affectedCrop`, `cropSlug`, `type`, `severity`, `image`, `symptoms`, `causes`, `prevention`, `management`, `relatedSlugs` | Drives Disease Library filtering and Disease Details |
| `FARMING_TIPS` (6 objects in `js/data.js`) | `id`, `topic`, `title`, `summary`, `points` | Renders 6 practical guidance cards on `farming-tips.html` |
| `localStorage['cropcare_saved_crops']` | JSON array of saved crop slugs (e.g., `["tomato","wheat"]`) | Persists bookmarked crops across page refreshes |

## 3.5 Technology Stack

| Layer / Component | Technology Used | Justification / Remarks |
| :--- | :--- | :--- |
| Markup / Structure | HTML5 | Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, forms, and tables |
| Styling & Layout | Pure CSS3 (No Bootstrap) | Custom CSS variables, Flexbox, CSS Grid, transitions, and responsive media queries |
| Client-Side Logic | Vanilla JavaScript (ES6+) | Array methods (`map`, `filter`, `find`), `URLSearchParams`, Regex validation, clean DOM APIs |
| Persistence | Browser Web Storage (`localStorage`) | Saves crop bookmarks cleanly without user login or a backend database |
| Development & Testing | VS Code Live Server, Google Chrome | Instant local serving and cross-viewport verification |

---

# CHAPTER 4: IMPLEMENTATION

## 4.1 Module Description

- **Shared Utilities (`js/main.js`):** Handles responsive mobile hamburger menu toggle, dynamic footer year (`new Date().getFullYear()`), `escapeHtml()` XSS protection, `handleImageError()` fallbacks, and reusable `createCropCard()` / `createDiseaseCard()` card builders.
- **Data Repository (`js/data.js`):** Stores top-level ES6 arrays `CROP_CATEGORIES`, `CROPS` (21), `DISEASES` (24), and `FARMING_TIPS` (6).
- **Bookmarks Manager (`js/bookmarks.js`):** Persists crop slugs in `localStorage` (`cropcare_saved_crops`), updates the navbar `Saved` count badge, and renders `saved-crops.html` with Remove and Clear All controls.
- **Explore & Disease Filtering (`js/explore.js`, `js/diseases.js`):** Perform real-time case-insensitive `.filter()` queries across crops and diseases with clean empty-state handling.
- **Dynamic Detail Loaders (`js/crop-details.js`, `js/disease-details.js`):** Parse `?crop=` and `?disease=` query strings via `URLSearchParams`, resolve matching records with `.find()`, and populate HTML containers or show graceful Not Found states.
- **Home, Tips & Contact (`js/home.js`, `js/farming-tips.js`, `js/contact.js`):** Populate featured crops on Home, render the 6 farming tips cards, and perform Regex-validated contact form checks.

## 4.2 User Interface Design

All pages follow the fresh green (`#176B2C`), deep forest green (`#0B3D20`), soft light green (`#EAF5E5`), and white palette defined in the CropCare visual reference:

- **Figure 4.1 – Home Page (`index.html`):** Features hero banner, 4 feature cards, 5 featured crops, and callout section (`documentation/screenshots/01-home-desktop.png`).
- **Figure 4.2 – Explore 21 Crops (`explore.html`):** Deep forest green section with leaf accent graphics, search pill, and 6 category pills (`documentation/screenshots/02-explore-crops-desktop.png`).
- **Figure 4.3 – Dynamic Crop Details (`crop-details.html?crop=tomato`):** Displays scientific name, growing specs, fertilizer guidance, linked diseases, farming tips, and related crops (`documentation/screenshots/03-crop-details-desktop.png`).
- **Figure 4.4 – Disease Library (`diseases.html`):** Multi-filter search toolbar across 24 diseases with risk & pathogen badges (`documentation/screenshots/04-diseases-desktop.png`).
- **Figure 4.5 – Dynamic Disease Details (`disease-details.html?disease=early-blight`):** Structured 2×2 panels for symptoms, causes, prevention, and management (`documentation/screenshots/05-disease-details-desktop.png`).
- **Figure 4.6 – Farming Tips & Saved Crops (`farming-tips.html`, `saved-crops.html`):** Scenic agricultural banners with practical farming cards and persistent saved crops (`documentation/screenshots/06-farming-tips-desktop.png`, `07-saved-crops-desktop.png`).
- **Figure 4.7 – Responsive Mobile View (`375×812`):** Single-column responsive stacking with collapsible navigation (`documentation/screenshots/10-home-mobile.png`).

## 4.3 Key Code Snippets

**Dynamic URL Query Lookup (`js/crop-details.js`):**
```javascript
const params = new URLSearchParams(window.location.search);
const slug = (params.get('crop') || '').trim().toLowerCase();
const crop = CROPS.find(function (item) { return item.slug === slug; });
if (!crop) {
  contentBox.hidden = true;
  notFoundBox.hidden = false;
  return;
}
```

**Safe Local Storage Bookmark Persistence (`js/bookmarks.js`):**
```javascript
function toggleBookmark(slug) {
  const saved = getSavedCrops();
  const updated = saved.includes(slug)
    ? saved.filter(function (item) { return item !== slug; })
    : saved.concat([slug]);
  const ok = saveCropsToStorage(updated);
  updateSavedBadge();
  return { ok: ok, isSaved: updated.includes(slug), count: updated.length };
}
```

---

# CHAPTER 5: TESTING & RESULTS

## 5.1 Testing Strategy

Testing combined **unit/functional verification** of JavaScript filtering, regex validation, and Local Storage persistence with **end-to-end browser testing** in Google Chrome across desktop (`1366×860`), tablet (`768×1024`), and mobile (`375×812`) viewports, plus console and HTTP response monitoring.

## 5.2 Test Cases

| TC ID | Feature | Input / Action | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TC-01 | Home Page Loading | Open `index.html` | Hero heading, 4 feature cards, 5 featured crops, 0 broken images | All rendered; `brokenImgs=0` | Pass |
| TC-02 | Navigation Links & Explore Page | Verify 7 nav links and click Explore Crops | All 7 links valid and navigates to `explore.html` | 7 links verified; navigated cleanly | Pass |
| TC-03 | All 21 Crop Cards & Images | Load `explore.html` | 21 crop cards render and all 21 crop images load | `CropCards=21`, `totalImgs=21`, `brokenImgs=0` | Pass |
| TC-04 | Crop Search & Empty State | Search `"Wheat"`, then `"xyzxyz"`, then reset | Matches Wheat; empty state shown; reset restores 21 | `Wheat=1`, `empty=true`, `restored=21` | Pass |
| TC-05 | Crop Category Filters | Click Cereals, Pulses, Vegetables, Fruits, Others | Counts match `4, 4, 5, 4, 4` | `4, 4, 5, 4, 4` observed | Pass |
| TC-06 | Dynamic Crop Details & Invalid Param | Open `?crop=tomato` and `?crop=nonexistent` | Tomato shows `(Solanum lycopersicum)`; bad slug shows Not Found | `brokenImgs=0`, `notFound=true` | Pass |
| TC-07 | Disease Library Search & Filters | Filter Blight + Tomato + High, then `xyzxyz`, then Reset | All=24, Tomato+High+Blight=1, empty=true, reset=24 | `All=24`, `Filtered=1`, `empty=true`, `afterReset=24` | Pass |
| TC-08 | Disease Details & Invalid Param | Open `?disease=early-blight` and `?disease=badslug` | Early Blight loads symptoms; badslug shows Not Found | `Name="Early Blight"`, `symptoms=3`, `notFound=true` | Pass |
| TC-09 | Farming Tips Page | Open `farming-tips.html` | 6 farming tip cards render | `TipCards=6` | Pass |
| TC-10 | Bookmarks & Local Storage Persistence | Save Tomato & Wheat, reload, remove, Clear All | 2 saved persist across reload; remove leaves 1; Clear All resets | `afterReload=2`, `afterRemove=1`, `emptyAfterClear=true` | Pass |
| TC-11 | About Page & Coverage Table | Open `about.html` | Farmer image loads and 5-row coverage table renders | `brokenImgs=0`, `tableRows=5` | Pass |
| TC-12 | Contact Form Validation | Submit empty, invalid email, then valid details | Invalid inputs blocked; valid submission confirms on-screen | `emptyErr=true`, `emailErr=true`, `confirmed=true` | Pass |
| TC-13 | 404 Page | Open `404.html` | Displays 404 heading | `H1=404` | Pass |
| TC-14 | Responsive Layout & Mobile Menu | Check 768px and 375px viewports + toggle hamburger menu | 0 horizontal overflow; mobile menu opens | `tabletOverflow=false`, `mobileOverflow=false`, `menuOpen=true` | Pass |
| TC-15 | Zero Console & HTTP Errors | Monitor console, runtime exceptions, and local requests | 0 console errors, 0 JS exceptions, 0 failed local requests | `consoleErr=0`, `pageErr=0`, `failedReq=0` | Pass |

## 5.3 Results and Discussion

All 15 automated test cases passed with zero console errors, zero uncaught JavaScript runtime exceptions, zero failed HTTP requests, and zero broken crop images across all 21 assets. Adding `[hidden] { display: none !important; }` in `css/style.css` ensured confirmation alerts and empty states toggle cleanly without CSS display overrides. Visual inspection of all 10 screenshots confirmed clean spacing, color harmony, image cropping (`object-fit: cover`), and readability across desktop and mobile viewports.

## 5.4 Performance Evaluation

Because all 21 crops, 24 diseases, and 6 farming tips are stored in memory in `js/data.js` and rendered via vanilla DOM operations without network round-trips or framework bundle overhead, page loads, search filtering, and bookmark updates occur virtually instantaneously on standard client hardware.

---

# CHAPTER 6: CONCLUSION & FUTURE SCOPE

## 6.1 Conclusion

**CropCare** successfully achieves all stated academic objectives by delivering a clean, responsive, framework-free Crop Disease Information and Farming Guidance Portal built solely with HTML5, CSS3, and Vanilla JavaScript. All 21 existing crop images are properly integrated, 24 crop diseases and 6 practical farming guides are structured cleanly, and user bookmarks persist reliably across sessions via Browser Local Storage.

## 6.2 Limitations

- Static client-side dataset (`js/data.js`) without a live backend server or database.
- Informational reference portal only; does not perform AI or camera-based leaf image disease detection.
- Bookmarks are stored per browser via `localStorage` rather than synced across devices.
- Contact form validates inputs client-side and does not send real emails.

## 6.3 Future Scope

- Backend REST API and relational/NoSQL database integration for dynamic crop and disease updates by agricultural experts.
- User authentication and cloud-synced farmer profiles.
- Integration of a trained Convolutional Neural Network (CNN) model for optional leaf-image disease classification (clearly planned as a future enhancement).
- Live regional weather API integration for timely blight/rust risk advisories and multilingual regional language support.

---

# APPENDIX A: PROJECT SETUP & SYLLABUS ALIGNMENT

To run CropCare locally, open the project root in Visual Studio Code and launch `index.html` using **Live Server** (or run `python -m http.server 5500` and visit `http://127.0.0.1:5500/index.html`). Complete HTML5, CSS3, and JavaScript syllabus-to-code mappings are documented in `documentation/SYLLABUS_MAPPING.md`.

---

# REFERENCES

1. Cameron, K. H., Somachandra, K. P., Curry, C. N., Jenner, W. H. & Hobbs, S. L. A. 2016, 'Delivering Actionable Plant Health Knowledge to Smallholder Farmers Through the Plantwise Program', *Journal of Agricultural & Food Information*, vol. 17, no. 4, pp. 212–229.
2. FAO 2019, *Digital technologies in agriculture and rural areas — Status report*, Food and Agriculture Organization of the United Nations, Rome.
3. FAO & ITU 2016, *E-agriculture strategy guide*, Food and Agriculture Organization of the United Nations and International Telecommunication Union, Rome.
4. Hughes, D. P. & Salathé, M. 2015, *An open access repository of images on plant health to enable the development of mobile disease diagnostics*, arXiv preprint arXiv:1511.08060.
5. Leach, M. C. & Hobbs, S. L. A. 2013, 'Plantwise knowledge bank: delivering plant health information to developing country users', *Learned Publishing*, vol. 26, no. 3, pp. 180–185.
6. MDN Web Docs, *Window: localStorage property — Web APIs*, Mozilla Foundation, viewed 26 November 2026, (https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).
7. Ministry of Agriculture & Farmers Welfare, *mKisan Portal*, Government of India, viewed 26 November 2026, (https://mkisan.gov.in).
8. Mohanty, S. P., Hughes, D. P. & Salathé, M. 2016, 'Using Deep Learning for Image-Based Plant Disease Detection', *Frontiers in Plant Science*, vol. 7, art. 1419.
9. World Wide Web Consortium (W3C), *HTML & CSS Specifications*, viewed 26 November 2026, (https://www.w3.org/TR/).

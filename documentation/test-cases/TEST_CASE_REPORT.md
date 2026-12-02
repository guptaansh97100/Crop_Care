# CropCare – Actual Test Case Report

**Test Environment:** Google Chrome (Headless & Live DOM), Local HTTP Server (`http://127.0.0.1:5525`), Desktop (`1366x860`), Tablet (`768x1024`), Mobile (`375x812`).  
**Raw Test Output:** [test-results.json](file:///c:/Users/acer/Desktop/frontend%20project/documentation/test-cases/test-results.json)  
**Overall Result:** **15 / 15 Test Suites Passed** (`0` console errors, `0` uncaught JS exceptions, `0` failed local HTTP requests, `0` broken images).

---

| Test Case ID | Feature | Input / Action | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Home Page Loading | Open `index.html` | Hero heading, 4 feature cards, 5 featured crops, 0 broken images | Rendered cleanly; `brokenImgs=0` | **Pass** |
| **TC-02** | Navigation Links | Verify 7 navbar links & click Explore Crops | Valid `.html` links and navigates to `explore.html` | 7 valid links; navigated cleanly | **Pass** |
| **TC-03** | All 21 Crops & Images | Load `explore.html` | 21 crop cards render and all 21 crop images load | `CropCards=21`, `totalImgs=21`, `brokenImgs=0` | **Pass** |
| **TC-04** | Crop Search & Empty State | Search `"Wheat"`, then `"xyzxyz"`, then reset | Matches Wheat; empty state shown; reset restores 21 | `Wheat=1`, `empty=true`, `restored=21` | **Pass** |
| **TC-05** | Category Filters | Click Cereals, Pulses, Vegetables, Fruits, Others | Exact counts: `4, 4, 5, 4, 4` | `Cereals:4, Pulses:4, Vegetables:5, Fruits:4, Others:4` | **Pass** |
| **TC-06** | Dynamic Crop Details & Invalid Param | Open `?crop=tomato` and `?crop=nonexistent` | Tomato shows `(Solanum lycopersicum)`; invalid shows Crop Not Found | `brokenImgs=0`, `notFound=true` | **Pass** |
| **TC-07** | Disease Library Filters | Search `"Blight"`, select Tomato + High, search `"xyzxyz"`, click Reset | `All=24`, filtered=`1`, empty=`true`, reset=`24` | `All=24, Filtered=1, empty=true, afterReset=24` | **Pass** |
| **TC-08** | Disease Details & Invalid Param | Open `?disease=early-blight` and `?disease=badslug` | Early Blight loads symptoms; invalid shows Disease Not Found | `symptoms=3`, `notFound=true` | **Pass** |
| **TC-09** | Farming Tips Page | Open `farming-tips.html` | 6 farming tip cards render | `TipCards=6` | **Pass** |
| **TC-10** | Bookmarks & Local Storage | Save Tomato & Wheat, reload, remove Tomato, Clear All | 2 saved persist across reload; remove leaves 1; Clear All restores empty state | `beforeReload=2, afterReload=2, afterRemove=1, emptyAfterClear=true` | **Pass** |
| **TC-11** | About Page & Coverage Table | Open `about.html` | Farmer image loads & 5-row category table renders | `brokenImgs=0, tableRows=5` | **Pass** |
| **TC-12** | Contact Form Validation | Submit empty, `"bad@email"`, then valid form | Invalid blocked inline; valid confirms on-screen | `emptyErr=true, emailErr=true, confirmed=true` | **Pass** |
| **TC-13** | 404 Page | Open `404.html` | Displays 404 heading and return links | `H1=404` | **Pass** |
| **TC-14** | Responsive Layout & Menu | Test `768x1024` & `375x812` + hamburger menu toggle | 0 horizontal overflow; mobile menu opens | `tabletOverflow=false, mobileOverflow=false, menuOpen=true` | **Pass** |
| **TC-15** | Console & HTTP Errors | Monitor console, runtime errors, and HTTP responses | 0 console errors, 0 JS exceptions, 0 failed local requests | `consoleErr=0, pageErr=0, failedReq=0` | **Pass** |

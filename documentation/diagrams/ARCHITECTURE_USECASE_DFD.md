# CropCare – System Architecture, Use Case & Data Flow Diagrams

## 1. System Architecture Diagram

```mermaid
flowchart TB
    U["User (Desktop / Tablet / Mobile Browser)"] --> UI["HTML5 + CSS3 Interface Layer\n(10 Pages, Inline Navbar & Footer, CSS Grid/Flexbox, Media Queries)"]
    UI --> JS["Vanilla JavaScript Logic Layer\n(main.js, bookmarks.js, home.js, explore.js, crop-details.js, diseases.js, disease-details.js, farming-tips.js, contact.js)"]
    JS --> DATA["In-Memory Static Datasets\n(js/data.js: 21 Crops, 24 Diseases, 6 Farming Tips)"]
    JS --> LS["Browser Web Storage API (localStorage)\ncropcare_saved_crops"]
```

---

## 2. Use Case Diagram

```mermaid
flowchart LR
    Actor(["Visitor / Farmer / Student"])
    subgraph CropCare["CropCare Web Portal"]
        UC1(("Browse Home & Featured Crops"))
        UC2(("Search & Filter 21 Crops"))
        UC3(("View Crop Details\n(?crop=slug)"))
        UC4(("Search & Filter 24 Diseases"))
        UC5(("View Disease Details\n(?disease=slug)"))
        UC6(("Bookmark / Remove Saved Crops"))
        UC7(("Read Practical Farming Tips"))
        UC8(("Submit Validated Contact Form"))
        UC9(("Navigate Responsive Mobile Menu"))
    end
    Actor --> UC1
    Actor --> UC2
    Actor --> UC3
    Actor --> UC4
    Actor --> UC5
    Actor --> UC6
    Actor --> UC7
    Actor --> UC8
    Actor --> UC9
```

---

## 3. Context-Level & Level-1 Data Flow Diagram (DFD)

```mermaid
flowchart LR
    User["User"] -->|"Search Query, Category/Disease Filters"| P1["1.0 Search & Filter Engine\n(explore.js / diseases.js)"]
    User -->|"Crop / Disease Slug (?crop=, ?disease=)"| P2["2.0 Dynamic Detail Renderer\n(crop-details.js / disease-details.js)"]
    User -->|"Bookmark Save / Remove / Clear Click"| P3["3.0 Saved Crops Bookmark Manager\n(bookmarks.js)"]
    User -->|"Name, Email, Subject, Message"| P4["4.0 Client-Side Form Validator\n(contact.js)"]

    D1[("js/data.js\nStatic Crop & Disease Records")] -->|"Crop & Disease Objects"| P1
    D1 -->|"Matched Record"| P2
    D2[("Browser localStorage")] <-->|"Read / Write Crop Slugs"| P3

    P1 -->|"Filtered Cards / Empty State"| User
    P2 -->|"Structured Crop / Disease Page or Fallback"| User
    P3 -->|"Saved Crops List & Clear All"| User
    P4 -->|"Inline Errors or On-Screen Confirmation"| User
```

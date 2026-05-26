# Synent Nexus — Stark Editorial Minimalist Platform

Synent Nexus is a premium, high-contrast, multi-page web platform built for an AI Creative & Digital Consulting Agency. 

Following a strict **Stark Editorial Minimalist Light Theme**, the platform utilizes a curated color scheme (soft paper-texture background, bold ink-black typography, crisp fine dividers, and a single high-visibility neon lime green accent).

---

## 🎨 Typography & Design Tokens
- **Font Sans**: `Inter` (stark, bold sans-serif headings and structured labels)
- **Font Serif**: `Playfair Display` (graceful, elegant serif italics mixed in headings for dynamic focus)
- **Background**: `#F9FAFB` (soft, light gray/white editorial texture)
- **Contrast Text**: `#0B0F19` (high-contrast slate-black for strong ink readability)
- **Accent Highlighting**: `#C5FF41` (vibrant neon lime green used for statuses, outline boxes, and buttons)

---

## 📁 Technical Architecture
- **HTML5 & Semantic Structure**: Fully accessible semantic tags with unique IDs for fast browser verification.
- **Pure Vanilla CSS3**: Custom layout primitives, asymmetrical grids, flat outline buttons with paper-shadow translate animations.
- **Modular ES6 JavaScript**: Separated logic files for robust event handling:
  - `js/main.js`: Sticky navigation morphs, mobile menu drawer slide-outs, local-storage high-contrast theme systems, intersection scroll reveals, logarithmic stats counters, and accordionFAQ controls.
  - `js/calculator.js`: Interactive cost estimator calculations, dynamic subtotal calculations, price counter increments, and localStorage data saving.
  - `js/contact.js`: Estimator pre-fills selectors, details quote summaries formatted inside descriptions, real-time client-side error input validations.

---

## 🚀 Verification Checks
- **Responsive Layout**: Validated responsive grids dropping columns seamlessly across viewports (`360px` to `1200px+`).
- **Calculator Logic**: Verified real-time computations with subtotals breakdown toggles.
- **Pre-fill Integration**: Confirmed automated quote data loaders when transitioning from `services.html` to `contact.html`.

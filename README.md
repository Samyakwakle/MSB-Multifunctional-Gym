# MSB Multifunctional Gym — Showcase Website

A fast, mobile-first, single-page showcase website for **MSB Multifunctional Gym** in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Built with semantic HTML5, modular CSS, and vanilla JavaScript with zero build step.

## Project Structure

- `index.html` — Semantic single-page layout, SEO meta tags, Open Graph tags, and `HealthClub` JSON-LD schema
- `css/styles.css` — Design tokens, responsive layout (360px–1920px), true CSS `columns` masonry gallery, and accessible lightbox styles
- `js/main.js` — `CONFIG` object at the top of the file, dynamic rendering from `data/content.json`, mobile navigation, scroll reveal, count-up, and lightbox focus trap
- `data/content.json` — Editable data for equipment zones, training programs, facilities, review highlights, and gallery photos
- `assets/images/` — WebP gym photos (all under 70 KB) and an image replacement guide

## How the Owner Updates Content

All editable business details live in two simple files—no build tools or coding knowledge required:

### 1. Business Info, Phone, Hours & Links (`js/main.js`)
Open `js/main.js` and edit the `CONFIG` object at the very top of the file:
- **Phone & WhatsApp:** Update `contact.primaryPhone` and `contact.whatsappPrefill`.
- **Address & Landmark:** Update `address.street`, `address.landmark`, `address.city`, `address.state`, and `address.pincode`.
- **Opening Hours:** Update `hours.monday` through `hours.sunday`.
- **Social Links:** Update `socialLinks.instagram` and `socialLinks.facebook`.
- **Google Rating:** Update `ratings.googleRating` and `ratings.googleReviewCount` (leave empty to hide the badge).

### 2. Zones, Programs, Facilities & Gallery (`data/content.json`)
Open `data/content.json` to add, remove, or edit:
- `zones` — Equipment & workout zone cards
- `programs` — Training programs & group classes
- `facilities` — Verified on-site amenities
- `whyTrainHere` — Review theme highlight cards
- `gallery` — Photos shown in the masonry gallery and lightbox

### 3. Removing the Top Preview Ribbon
To remove the `"Preview design for MSB Multifunctional Gym"` ribbon permanently, delete the single `<div class="preview-ribbon" id="previewRibbon">...</div>` block near the top of `index.html`.

### 4. Developer Credit
Update `"Designed & developed by [AGENCY / DEVELOPER NAME]"` in the `<footer>` of `index.html`.

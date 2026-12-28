# LINAKAN Frontend Refactor — Session Log

## Goal
Refactor LINAKAN frontend: move inline CSS to CSS files, introduce reusable vanilla-JS components (Navbar, Card, Modal, Toast), implement hash-router SPA navigation, clean JS global state, and separate login page from landing page.

## Stack
- HTML + CSS (design tokens in `variables.css`) + vanilla ES6 JS
- No framework
- PRD rules strict (≥85% match, 2kg min, 15km radius, explicit buyer confirmation)

## Progress Summary

### ✅ Completed

#### UI Cleanup
- [x] Move all inline `<style>` from `index.html` to `assets/css/base.css` (landing overrides + utility classes)
- [x] Convert all remaining `style="…"` attributes in `index.html` to utility classes (`role-meta`, `admin-divider`, `w-100`, `fw-semibold`, `fs-sm`, `text-muted`)
- [x] Fix HTML syntax error around "Buka Admin Dashboard" button
- [x] Standardize utility vs semantic class names across `index.html`

#### Component Refactor
- [x] Create reusable components folder `components/` with:
  - `navbar.js` → `LINAKAN.components.Navbar.create({currentRole, onLoginClick, onRoleSwitch})`
  - `card.js` → `LINAKAN.components.Card.create({header, body, footer})`
  - `modal.js` → `LINAKAN.components.Modal.open(contentHTML)` / `.close()`
  - `toast.js` → `LINAKAN.components.Toast.showToast(message, type?, duration?)`
  - `index.js` → exports all components via `window.LINAKAN.components`

#### JS Refactor
- [x] Expose `DataManager` via `window.LINAKAN.Data` for modular access (`assets/js/data.js`)
- [x] Create `assets/js/app.js` as single entry point (router + component init)
- [x] Remove inline script block from `index.html`, now loads only `data.js` + `app.js`

#### Router (Hash-based SPA)
- [x] `router()` in `app.js` fetches page HTML fragments into `document.body` and re-injects Navbar component
- [x] Navigation uses `location.hash` (`#seller`, `#farmer`, `#admin`) instead of `window.location.href`
- [x] `window.addEventListener("hashchange", router)` handles navigation
- [x] Navbar `onLoginClick` → `#home`, `onRoleSwitch` → `login.html`

#### Login Page Separation
- [x] Create `login.html` as standalone auth page (moved all login logic there)
- [x] Landing page (`index.html`) now pure portfolio/marketing page
- [x] Login button in navbar links to `login.html`
- [x] `assets/images/` folder created with `.gitkeep` for future image assets

### 🔄 In Progress / Pending

#### Remaining Inline Styles
- [ ] Strip remaining `style=` attributes from `seller/`, `farmer/`, `admin/` pages using utility classes in `base.css`
  - `admin/dashboard.html` (chart cards, bar widths, empty states)
  - `farmer/dashboard.html`, `farmer/listing-detail.html`, `farmer/marketplace.html`, `farmer/transactions.html`, `farmer/wallet.html`
  - `seller/dashboard.html`, `seller/create-listing.html`, `seller/listings.html`, `seller/transactions.html`

#### Component Integration
- [ ] Integrate `Modal` (checkout confirmation) + `Toast` (reservation success) into farmer & seller pages
- [ ] Replace `.feature-item` blocks in `index.html` with `Card.create` calls (optional enhancement)

#### Verification
- [ ] Run PRD validation checklist
- [ ] Responsive test on 320px & 1440px
- [ ] Console-no-error check

## Key Files Modified/Created

### New Files
- `components/navbar.js`, `card.js`, `modal.js`, `toast.js`, `index.js`
- `login.html`
- `assets/js/app.js`
- `assets/images/.gitkeep`

### Modified Files
- `index.html` — removed login section, cleaned inline styles, loads `app.js`
- `assets/js/data.js` — exposes `window.LINAKAN.Data`
- `assets/css/base.css` — added utility classes (`fw-semibold`, `fs-sm`, `text-muted`, `w-100`, `role-meta`, `admin-divider`)

## Architecture Decisions

1. **SPA over MPA** — hash-router SPA, navigation replaces `location.href` with `location.hash`
2. **Navbar via component** — render Navbar dynamically inside `router()`, insert at `body` top in every route
3. **Utility classes over inline styles** — all `style="…"` map to utility classes in `base.css`
4. **Login separate from landing** — `login.html` owns auth flow; `index.html` is pure marketing/portfolio
5. **Data layer** — `DataManager` IIFE exposed via `window.LINAKAN.Data`; no ES modules (keep simple vanilla)

## Component API Reference

```js
// Navbar
LINAKAN.components.Navbar.create({currentRole, onLoginClick, onRoleSwitch}) → HTMLElement

// Card
LINAKAN.components.Card.create({header, body, footer}) → HTMLElement

// Modal
LINAKAN.components.Modal.open(contentHTML)
LINAKAN.components.Modal.close()

// Toast
LINAKAN.components.Toast.showToast(message, type='info', duration=3000)

// Data
LINAKAN.Data.getAllListings()
LINAKAN.Data.getAllSellers()
LINAKAN.Data.getAllFarmers()
LINAKAN.Data.setCurrentUser(id, role)
LINAKAN.Data.getCurrentUser()
```

## Next Steps (Priority)

1. **Design Direction for Landing Page** — decide visual style (brutalism, minimalist, organic/earthy, etc.) and typography for farming/livestock theme
2. **Clean remaining inline styles** in seller/farmer/admin pages
3. **Integrate Modal/Toast** in checkout flows
4. **Run verification checklist**

## Design Questions for Landing Page (index.html)

**Style Direction:**
- Brutalist (raw, bold, high contrast, asymmetric)?
- Minimalist (clean, whitespace, restrained)?
- Organic/Earthy (warm tones, natural textures, rounded forms)?
- Modern SaaS (illustrations, gradients, friendly)?
- Something else?

**Typography for Farming/Livestock Theme (non-monotonous):**
- Serif for headings (editorial, trustworthy) + sans for UI?
- Rounded sans (friendly, approachable)?
- Variable font with distinctive character?
- Pairing suggestion: e.g., `DM Serif Display` + `DM Sans`, or `Fraunces` + `Inter`, or `Bricolage Grotesque` alone?

**Imagery Strategy:**
- Hero: photo vs illustration vs abstract pattern?
- Feature icons: emoji, SVG icons, or custom illustrations?
- Placeholder images in `assets/images/` — any naming convention?

**Color Palette:**
- Keep current CSS variables or evolve toward earth tones (olive, terracotta, cream, charcoal)?
- Accent color for CTAs?

Please answer the design questions above so I can evolve `index.html` into a polished portfolio landing page.
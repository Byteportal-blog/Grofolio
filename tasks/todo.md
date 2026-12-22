# Grofolio D2C Fashion Website — Task Checklist

## Phase 1: Foundation
- [ ] **Task 1**: Create `terms/index.html` and `contact/index.html` (reusing `#f` -> `/api/contact/`).
  - **Verify**: `verify_site.py`, `check_jsonld.py`, check `#f` form handler.
- [ ] **Task 2**: Update `assets/css/style.css` for expanded multi-column footer and consistent header/mobile menu styles.
  - **Verify**: `verify_site.py`, responsive CSS check.

## Checkpoint 1
- [ ] Foundation pages and shared CSS pass verification.

## Phase 2: Core Agency Pages
- [ ] **Task 3**: Update `about/index.html` (Intro, Story, Mission & Vision, Values, Founder Intro, Approach).
- [ ] **Task 4**: Create `services/index.html` (6 D2C fashion services with inclusions, benefits, process, deliverables, FAQs, CTA).
- [ ] **Task 5**: Create `industries/index.html` (Fashion & Clothing, D2C Fashion Brands, Online Clothing Stores).
- [ ] **Task 6**: Create `portfolio/index.html` (clearly separating Practice Projects vs Client Projects).

## Checkpoint 2
- [ ] `verify_site.py` and `check_jsonld.py` pass across all agency pages.

## Phase 3: Home Page, Blog Categories & SEO
- [ ] **Task 7**: Update `index.html` with all 10 D2C fashion sections + expanded footer + `FAQPage` schema (preserving 3D Three.js stage & `/api/contact/`).
- [ ] **Task 8**: Update `blogs/index.html` with category filters (`All Articles`, `Fashion Marketing`, `Social Media Marketing`, `SEO`, `Brand Strategy`, `D2C Growth`, `Digital Marketing`).
- [ ] **Task 9**: Update `sitemap.xml`, `llms.txt`, and header/footer links across existing pages (`privacy/index.html`, `blogs/*/index.html`).

## Final Checkpoint
- [ ] `verify_site.py` passes with 0 errors.
- [ ] `check_jsonld.py` passes with 0 errors.

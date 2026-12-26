# Grofolio Repositioning — Task Checklist

## Phase 1: Foundation & Contact Audit Flow
- [ ] **Task 1**: Update `api/contact.js` to forward all Business Growth Audit fields.
- [ ] **Task 2**: Update `contact/index.html` with the audit form + direct WhatsApp option.

## Checkpoint 1
- [ ] Contact form & API handler verified.

## Phase 2: Services Overview & 6 Dedicated Pages
- [ ] **Task 3**: Update `services/index.html` with the 4 core service categories.
- [ ] **Task 4**: Build `/services/local-seo/`, `/services/google-business-profile/`, `/services/lead-generation/`, `/services/website-development/`, `/services/social-media-marketing/`, `/services/google-ads/`.
- [ ] **Task 5**: Add 301 redirects in `vercel.json` for retired `/services/*` slugs.

## Checkpoint 2
- [ ] All service pages pass `verify_site.py` and `check_jsonld.py`.

## Phase 3: Industries, Portfolio, About & Homepage
- [ ] **Task 6**: Update `industries/index.html` (6 local business categories + D2C Fashion Brands niche).
- [ ] **Task 7**: Update `portfolio/index.html` (Self-Initiated Labs + Practice Projects).
- [ ] **Task 8**: Update `about/index.html` (`Helping Businesses Grow Through Digital Technology`).
- [ ] **Task 9**: Update `index.html` (Hero, Problems, 4 Services, Industries + D2C Fashion, Process, Why Grofolio, Portfolio, FAQs, Final Audit CTA, Footer).

## Final Checkpoint
- [ ] Update `sitemap.xml` and verify all HTML files & JSON-LD with `verify_site.py` and `check_jsonld.py`.

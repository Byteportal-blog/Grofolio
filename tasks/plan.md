# Implementation Plan: Grofolio Local Business + D2C Fashion Repositioning

## Overview
Reposition **grofolio.tech** around **"Turn Local Searches Into Real Customers"**—serving local businesses (Beauty & Salons, Clinics, Education, Interior Designers, Restaurants, Home Services) alongside **D2C Fashion Brands** as a featured niche—while keeping the existing Obsidian & Crimson (`#0c0204`, `#46010C`, `#820614`, `#C51723`, `#F5F1F1`) design system, `Bricolage Grotesque` + `Manrope` typography, Three.js 3D hero stage, and `/blogs/*/` content intact.

## Architecture Decisions
1. **4 Core Service Categories + 6 Dedicated Service Pages**:
   - `/services/index.html` presents the 4 core categories (`01. Local SEO & Google Business Profile`, `02. Lead Generation & Performance Marketing`, `03. Website & Conversion Optimisation`, `04. Social Media & Content Marketing`).
   - 6 dedicated service pages (`/services/local-seo/`, `/services/google-business-profile/`, `/services/lead-generation/`, `/services/website-development/`, `/services/social-media-marketing/`, `/services/google-ads/`), each containing: Customer problem, What Grofolio provides, How the service works, Deliverables, Expected measurements, FAQs, and Enquiry CTA.
   - Add 301 redirects in `vercel.json` from any retired `/services/*` slugs so no external links 404.
2. **Industries Including D2C Fashion**: `/industries/index.html` covers Beauty & Salons, Clinics, Education, Interior Designers, Restaurants, Home Services, **plus D2C Fashion Brands** as a clearly defined niche.
3. **Truthfulness & Zero Fabricated Claims**: Keep practice projects (including D2C fashion blueprints) clearly separated from verified self-initiated labs on `/portfolio/`; omit fabricated testimonials and never guarantee rankings/leads.
4. **Audit Lead-Gen Form + Backend Alignment**: Upgrade `/contact/` and `#contact` to the Business Growth Audit form (`Full name`, `Business name`, `Business category`, `Website URL`, `City`, `Phone / WhatsApp`, `Main business challenge`, `Services required`, CTA `Request My Free Audit`, plus direct WhatsApp link) and update `api/contact.js` to forward all fields cleanly.

## Task List

### Phase 1: Foundation & Contact Audit Flow
- [ ] **Task 1**: Update `api/contact.js` to accept and forward the expanded Business Growth Audit fields (`name`, `businessName`, `category`, `website`, `city`, `phone`, `challenge`, `services`) alongside `email`/`details`.
- [ ] **Task 2**: Update `/contact/index.html` with the Business Growth Audit form, direct WhatsApp option, and `"Let's Build Your Business Growth Strategy"` headline.

### Checkpoint 1: Foundation
- [ ] `api/contact.js` and `/contact/index.html` verified; `verify_site.py` & `check_jsonld.py` pass.

### Phase 2: 6 Dedicated Service Pages & Overview
- [ ] **Task 3**: Update `/services/index.html` around `"Everything You Need to Attract and Convert Customers"` and the 4 core categories.
- [ ] **Task 4**: Generate all 6 dedicated service pages (`/services/local-seo/`, `/services/google-business-profile/`, `/services/lead-generation/`, `/services/website-development/`, `/services/social-media-marketing/`, `/services/google-ads/`), each with Customer Problem, What Grofolio Provides, How It Works, Deliverables, Expected Measurements, FAQs, and Audit CTA.
- [ ] **Task 5**: Add 301 redirects in `vercel.json` for retired `/services/*` paths (`/services/seo/`, `/services/performance-marketing/`, `/services/website-optimization/`, etc.).

### Checkpoint 2: Services
- [ ] All 7 `/services/*` pages pass `verify_site.py`, `check_jsonld.py`, and responsive layout checks.

### Phase 3: Industries, Portfolio, About & Homepage
- [ ] **Task 6**: Update `/industries/index.html` with Beauty & Salons, Clinics, Education, Interior Designers, Restaurants, Home Services, and **D2C Fashion Brands** as a dedicated niche.
- [ ] **Task 7**: Update `/portfolio/index.html` with `"Practical Digital Solutions for Growing Businesses"` and clearly labeled Self-Initiated Labs vs. Practice Projects (including D2C Fashion).
- [ ] **Task 8**: Update `/about/index.html` with `"Helping Businesses Grow Through Digital Technology"`.
- [ ] **Task 9**: Update `index.html` with the exact Homepage sections (Hero `"Turn Local Searches Into Real Customers"`, Problems, 4 Core Services, Industries + D2C Fashion niche, 4-Step Process, Why Grofolio, Portfolio/Practice Projects, FAQs, Final Audit CTA, and unified Footer).

### Checkpoint 3: SEO & Final Verification
- [ ] Update `sitemap.xml` and footer/nav links across pages with the new `/services/*` URLs.
- [ ] Run `verify_site.py` and `check_jsonld.py` across all HTML files (0 errors).

## Risks and Mitigations
| Risk | Impact | Mitigation |
|---|---|---|
| Retired `/services/*` URLs breaking internal links or bookmarks | Medium | Update all internal links and add 301 redirects in `vercel.json` |
| New audit form fields not recorded in Google Sheet | Medium | Update `api/contact.js` and provide updated Apps Script `doPost` snippet |
| Missing WhatsApp number for direct WhatsApp button | Low | Confirm WhatsApp number with user before final wiring |

## Open Questions
1. **WhatsApp Number:** What phone/WhatsApp number (with country code, e.g. `+91...`) should the direct WhatsApp button on `/contact/` link to?
2. **Old Service URLs:** Should we redirect `/services/seo/`, `/services/performance-marketing/`, `/services/website-optimization/`, `/services/brand-strategy/`, `/services/content-marketing/` to the new 6 service URLs via `vercel.json` 301 redirects?

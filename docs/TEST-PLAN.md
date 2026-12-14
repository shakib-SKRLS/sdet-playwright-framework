# Test Plan — SDET Playwright Framework

## 1. Objective

Verify the core user journeys of the SauceDemo demo store (login → browse →
cart → checkout) and the contract of the JSONPlaceholder REST API, with an
automated suite that runs in CI on every push and pull request.

## 2. Scope

### In scope

- **UI functional testing** of SauceDemo: authentication (valid, invalid,
  locked-out, empty-field validation), product listing, cart add/remove,
  price sorting, checkout happy path and validation errors.
- **API testing** of JSONPlaceholder: CRUD operations on `/posts`, read
  operations on `/users`, response shape/field assertions, error handling
  (404), and a coarse response-time guard.
- **Data-driven cases** driven from JSON files in `data/`.

### Out of scope

- Performance/load testing (the single response-time assertion is a
  pathological-slowness guard, not a benchmark).
- Visual regression testing.
- Cross-browser coverage beyond Chromium (config is structured so
  Firefox/WebKit projects can be added).
- Testing SauceDemo features not on the core journey (e.g. footer links,
  burger-menu pages) and JSONPlaceholder resources other than posts/users.

## 3. Testing types covered

| Type | How |
| --- | --- |
| Functional | Every UI spec exercises a user-visible behaviour end to end |
| Smoke | Critical-path tests tagged `@smoke` (`--grep @smoke`) |
| Regression | Full suite runs in CI on every push/PR |
| API / contract | Status codes, response shape, field types, echoed payloads |
| Negative | Bad credentials, locked user, empty fields, missing checkout data, 404s |
| Data-driven | Login matrix from `data/users.json`; catalog from `data/products.json` |
| End-to-end | Login → add two items → cart → checkout → confirmation, with total verification |

## 4. Test environment

- **UI target:** https://www.saucedemo.com (override with `BASE_URL`)
- **API target:** https://jsonplaceholder.typicode.com (override with `API_BASE_URL`)
- **Browser:** Chromium (Playwright `Desktop Chrome` device profile)
- **Runtime:** Node.js 18+ locally; Node 20 on GitHub Actions (`ubuntu-latest`)
- **Test accounts:** SauceDemo's public demo users (see `data/users.json`)

## 5. Entry criteria

- Dependencies installed (`npm install`) and Chromium browser installed
  (`npx playwright install chromium`).
- Target services reachable.

## 6. Exit criteria

- All 28 tests pass locally and in CI.
- Any failure produces screenshot, video, and trace artifacts for triage.

## 7. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Public demo services can be slow or briefly unavailable | 2 retries in CI; generous timeouts; response-time threshold set loosely (5s) |
| Demo data could change upstream (prices, catalog) | Expected catalog kept in one data file (`data/products.json`) for a one-place update |
| `performance_glitch_user` login is deliberately slow | Extended URL assertion timeout for data-driven login cases |
| JSONPlaceholder does not persist writes | Tests assert echoed payloads and status codes, not re-read state |

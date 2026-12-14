# SDET Playwright Framework

A test automation framework built with **Playwright + TypeScript**, covering
both **UI automation** (Page Object Model) and **API automation**, with
data-driven test cases, custom fixtures, HTML reporting, and a GitHub Actions
CI pipeline.

The targets are public demo applications built for exactly this purpose:

- **UI:** [SauceDemo](https://www.saucedemo.com) — a demo e-commerce store
- **API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com) — a fake REST API

## What this demonstrates (SDET skills)

| Skill | Where it shows up in this repo |
| --- | --- |
| OOP / framework design | Page Object Model with a shared `BasePage` base class; each page object encapsulates its locators and exposes intent-level actions (`login()`, `addToCart()`, `sortBy()`) |
| UI test automation | 17 UI tests: login, inventory, cart, sorting, full checkout end-to-end |
| API test automation | 11 API tests: full CRUD on `/posts`, field/shape assertions, 404 handling, response-time guard |
| Data-driven testing | Login cases looped from `data/users.json`; catalog expectations from `data/products.json` |
| Fixtures / dependency injection | `fixtures/test-fixtures.ts` injects page objects and an API client into every spec |
| Negative testing | Wrong password, unknown user, locked-out user, empty fields, missing checkout details, non-existent API resources |
| Smoke / regression tagging | Key tests tagged `@smoke` (run with `--grep @smoke`) |
| CI/CD | `.github/workflows/playwright.yml` runs the full suite on every push/PR and uploads the HTML report as an artifact |
| Reporting & debugging | HTML report, plus screenshot / video / trace retained automatically on failure |
| Typed API client | `utils/api-client.ts` wraps Playwright's `APIRequestContext` with typed verb helpers |
| Test documentation | [Test plan](docs/TEST-PLAN.md), [sample bug report](docs/BUG-REPORT-SAMPLE.md), [AI-assisted testing notes](docs/AI-ASSISTED-TESTING.md) |

## Architecture

```
sdet-playwright-framework/
├── pages/                  # Page Object Model
│   ├── BasePage.ts         #   shared navigation/wait helpers
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/
│   └── test-fixtures.ts    # custom fixtures: page objects + apiClient
├── data/
│   ├── users.json          # SauceDemo users for data-driven login tests
│   └── products.json       # expected product catalog
├── utils/
│   └── api-client.ts       # typed wrapper over APIRequestContext
├── tests/
│   ├── ui/                 # login, inventory, checkout specs
│   └── api/                # posts, users specs
├── docs/                   # test plan, bug report sample, AI notes
├── .github/workflows/      # CI pipeline
└── playwright.config.ts
```

## Prerequisites

- Node.js 18+ (developed and verified on Node 24; CI uses Node 20)
- npm

## Setup

```bash
npm install
npx playwright install chromium
```

## Running the tests

```bash
npm test            # full suite (UI + API)
npm run test:ui     # UI tests only
npm run test:api    # API tests only
npm run test:headed # full suite with a visible browser
npm run report      # open the HTML report from the last run
npx playwright test --grep @smoke   # smoke subset only
```

Targets can be overridden with environment variables (see `.env.example`):
`BASE_URL` for the UI target and `API_BASE_URL` for the API target.

## Test coverage

28 tests, all passing (Chromium):

| Spec file | Tests | What it covers |
| --- | ---: | --- |
| `tests/ui/login.spec.ts` | 9 | Valid login, data-driven valid users (3), data-driven bad credentials (2), locked-out user, empty username/password |
| `tests/ui/inventory.spec.ts` | 5 | Catalog count, names/prices match expected data, add-to-cart badge, remove clears badge, price sorting verified ascending |
| `tests/ui/checkout.spec.ts` | 3 | Full E2E purchase with item-total verification, missing postal code, missing first name |
| `tests/api/posts.spec.ts` | 8 | GET list (100 items + shape), GET one, POST 201, PUT, PATCH, DELETE, 404, response-time guard |
| `tests/api/users.spec.ts` | 3 | GET list with field + email-format assertions, GET one, 404 |
| **Total** | **28** | |

## Design decisions

- **Locators:** SauceDemo marks elements with `data-test` attributes, so the
  config sets `testIdAttribute: 'data-test'` and page objects use
  `getByTestId` / `getByRole` instead of brittle CSS or XPath selectors.
- **Assertions on real data, not just visibility:** sorting is verified by
  parsing every price and asserting ascending order; checkout verifies the
  overview item total equals the sum of the cart item prices.
- **External test data:** users and the expected catalog live in JSON files,
  so adding a case is a data change, not a code change.
- **Failure evidence:** screenshots, video, and traces are retained on
  failure only, keeping passing runs clean and CI artifacts small.
- **Retries:** 2 retries in CI (to absorb transient network noise against
  public demo services), 0 locally so failures surface immediately.
- **Environment portability:** `CHROMIUM_EXECUTABLE_PATH` can point Playwright
  at a system Chromium, and an `HTTPS_PROXY` in the environment is respected
  for both browser and API traffic — useful in locked-down CI/sandbox setups.

## Notes

- SauceDemo and JSONPlaceholder are public demo services; no real user data
  is involved. JSONPlaceholder simulates writes (it echoes payloads back
  without persisting them), which the API tests assert accordingly.
- Browser coverage is Chromium only, by design, to keep the suite fast;
  adding Firefox/WebKit projects to `playwright.config.ts` is a one-block change.

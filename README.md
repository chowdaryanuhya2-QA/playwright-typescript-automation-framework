# Playwright + TypeScript Automation Framework

End-to-end UI and API test automation framework built with **Playwright** and **TypeScript**. Demonstrates a Page Object Model design, custom test fixtures, cross-browser execution, API testing, and CI integration with GitHub Actions.

- **UI target:** [saucedemo.com](https://www.saucedemo.com) — login, inventory, cart, and checkout flows
- **API target:** [dummyjson.com](https://dummyjson.com) — full CRUD coverage against the `/users` resource

## Why this project

Built to showcase the same patterns used in production automation frameworks: reusable page objects instead of inline locators, fixtures for setup/teardown instead of copy-pasted `beforeEach` blocks, parallel + cross-browser execution, and CI that runs on every push.

## Tech stack

| Layer | Tools |
|---|---|
| Test runner | Playwright Test |
| Language | TypeScript |
| Design pattern | Page Object Model + custom fixtures |
| API testing | Playwright `APIRequestContext` |
| CI/CD | GitHub Actions |
| Reporting | HTML, JUnit XML |

## Project structure

```
├── src/
│   ├── pages/          # Page Object classes (LoginPage, InventoryPage, CartPage, CheckoutPage)
│   ├── fixtures/        # Custom Playwright fixtures (authenticatedPage, page objects)
│   ├── api/              # Lightweight API client wrapper
│   └── data/             # Test data (users, checkout info)
├── tests/
│   ├── ui/                  # UI specs (login, cart & checkout)
│   └── api/                 # API specs (dummyjson users CRUD)
├── playwright.config.ts
└── .github/workflows/ci.yml
```

## Getting started

```bash
npm install
npx playwright install --with-deps

# run everything
npm test

# run a subset
npm run test:ui
npm run test:api

# debug / headed mode
npm run test:headed
npm run test:debug

# view the last HTML report
npm run report
```

## What's covered

**UI (`tests/ui`)**
- Valid login, locked-out user, invalid credentials
- Add/remove cart items, cart badge count
- Product sort ordering
- Full checkout flow including the "postal code required" validation error

**API (`tests/api`)**
- `GET /users` — pagination + response schema
- `GET /users/{id}` — happy path and 404 for a missing id
- `POST /users/add` — payload echo and generated id
- `PUT /users/{id}` — partial update / field merge
- `DELETE /users/{id}` — deletion confirmation

## CI

Every push and pull request to `main` runs the full suite (UI across the Playwright config's browser projects, plus the API suite) via [`.github/workflows/ci.yml`](.github/workflows/ci.yml) and uploads the HTML report as a build artifact.

## Author

**Anuhya Chowdary** — Senior QA Automation Engineer / SDET
[GitHub](https://github.com/chowdaryanuhya2-QA) · [LinkedIn](https://www.linkedin.com/in/anuhya-chowdary-testing/) · chowdaryanuhya2@gmail.com

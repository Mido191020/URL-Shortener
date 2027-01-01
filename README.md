# URL Shortener API & Web App

A Node.js, Express, and MongoDB URL shortener featuring cryptographically random collision-checked short codes, strict `http:`/`https:` protocol validation, safe relative redirects, Pug server-rendered views, and automated Node.js test CI.

[![Node CI](https://github.com/Mido191020/URL-Shortener/actions/workflows/ci.yml/badge.svg)](https://github.com/Mido191020/URL-Shortener/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## Architecture & Request Flow

Incoming URLs are validated with the native `URL` parser (`http:` / `https:` only — blocking `javascript:` and `data:` payloads), deduplicated against MongoDB, assigned a collision-checked 12-hex-character ID (`crypto.randomBytes(6)`), and served via safe redirects without trusting the `Host` header.

```mermaid
sequenceDiagram
    participant C as Client / Browser
    participant E as Express Router (routes/URLroute.js)
    participant Ctrl as URLcontroller.js
    participant DB as MongoDB (models/Urlmodel.js)

    C->>E: POST / (longUrl)
    E->>Ctrl: ShortURL()
    Ctrl->>Ctrl: isValidUrl() [http/https only]
    Ctrl->>DB: findOne({ originalUrl })
    alt Existing URL found
        DB-->>Ctrl: existing shortUrlVersion
    else New URL
        Ctrl->>Ctrl: crypto.randomBytes(6).toString("hex")
        Ctrl->>DB: Verify uniqueness & save document
    end
    Ctrl-->>C: Render views/result.pug with short link

    C->>E: GET /:shortUrl
    E->>Ctrl: Redirect()
    Ctrl->>DB: findOne({ shortUrlVersion })
    DB-->>Ctrl: originalUrl
    Ctrl-->>C: HTTP 302 Redirect -> originalUrl
```

---

## Configuration (`.env`)

Copy `.env.example` to `.env` and configure:

| Variable | Required | Description | Example |
| :--- | :--- | :--- | :--- |
| `DATABASE` | Yes | MongoDB connection URI read by `db.js` | `mongodb://127.0.0.1:27017/url-shortener` |
| `PUBLIC_BASE_URL` | No | Explicit public origin prepended to generated short links (avoids `Host` header injection; falls back to relative paths) | `http://localhost:3000` |
| `PORT` | No | HTTP server port read by `bin/www` | `3000` |

---

## Project Structure

```text
.
├── .github/workflows/ci.yml   # GitHub Actions CI (Node 20 + node --test)
├── .env.example               # Environment variable template
├── .gitignore                 # Ignores node_modules, .env, logs
├── Controllers/
│   └── URLcontroller.js       # URL validation, collision-checked ID generation, redirect logic
├── LICENSE                    # MIT License
├── README.md                  # Documentation
├── app.js                     # Express setup, middleware, Pug view engine, error handler
├── bin/www                    # HTTP server entrypoint
├── db.js                      # Mongoose connection helper (reads process.env.DATABASE)
├── models/Urlmodel.js         # Mongoose schema (originalUrl, shortUrlVersion)
├── public/stylesheets/        # Static CSS assets
├── routes/
│   ├── URLroute.js            # Primary shortener & redirect routes
│   └── index.js               # Default index route
├── tests/
│   └── urlController.test.js  # Security & client-origin regression tests
└── views/
    ├── error.pug              # Error template
    ├── home.pug               # URL submission form
    ├── layout.pug             # Base Pug layout
    └── result.pug             # Generated short URL view with clipboard copy
```

---

## Setup, Run & Test

Requires **Node.js 18+** (CI uses Node 20) and a running **MongoDB** instance.

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Start the server (http://localhost:3000)
npm start

# Development mode with auto-reload
npm run dev

# 4. Run automated security & view tests (matches CI)
npm test
```

---

## Limitations & Engineering Trade-offs

- **Unbounded Loop on Collision:** `createShortUrl()` loops until a free 48-bit hex token is found; at 12 hex chars (`2^48` space), collisions are negligible for small/medium datasets, though a unique index + retry cap would harden high-concurrency writes.
- **No Rate Limiting or Auth:** Designed as a focused backend service without per-IP rate limiting or user accounts.
- **Static Regression Tests:** `tests/urlController.test.js` runs zero-DB security assertions in CI; full end-to-end integration tests require a live or in-memory MongoDB instance.

---

## License

Copyright (c) 2026 Ahmed Tarek. Licensed under the [MIT License](LICENSE).

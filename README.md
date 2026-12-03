# URL Shortener

A small Express, Pug, and MongoDB application that stores long URLs and redirects short identifiers to their saved destinations.

## Requirements

- Node.js and npm.
- A MongoDB instance.

## Configure

Create a local `.env` file:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/url_shortener
PORT=3000
PUBLIC_BASE_URL=http://localhost:3000
```

`MONGODB_URI` is used by `db.js`. `PORT` is optional. Set `PUBLIC_BASE_URL` to the canonical public origin when deploying behind a domain or reverse proxy; if omitted, result links are relative and do not trust the incoming `Host` header. Keep database credentials out of version control.

## Run

```sh
npm install
npm start
```

Open `http://localhost:3000`. For automatic restarts during development, use `npm run dev`.

## Current behavior and limits

- Short identifiers are generated from cryptographically random bytes and checked against stored identifiers.
- Only `http:` and `https:` destination URLs are accepted.
- The repository does not currently define an automated test script or rate limiting.

The application is an educational project and should be reviewed and configured before public deployment.

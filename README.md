# URL Shortener

A lightweight, secure URL shortener built with Node.js, Express, and MongoDB.

## Features
- **Collision-Checked:** Uses cryptographically random bytes to generate unique identifiers.
- **Protocol Validation:** Strictly allows only `http:` and `https:` to prevent malicious redirects.
- **Safe Redirects:** Avoids Host header injection by using server-side configuration.

## Requirements
- Node.js (v20+)
- MongoDB instance

## Configuration
Create a `.env` file in the root directory:

```env
DATABASE=mongodb://127.0.0.1:27017/url_shortener
PORT=3000
```

## Installation & Run
```bash
npm install
npm start
```

Open `http://localhost:3000` in your browser. For development with auto-restarts, use `npm run dev`.

## Testing
This project includes basic structural validation tests:
```bash
npm test
```

## License
ISC

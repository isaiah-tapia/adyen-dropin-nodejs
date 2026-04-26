# Adyen Express.js Boilerplate

A 1-to-1 Node.js / Express port of the Python Flask Adyen integration.

## File mapping — Python → Node.js

| Python (Flask)            | Node.js (Express)                         | What it does                              |
|---------------------------|-------------------------------------------|-------------------------------------------|
| `config.py`               | `src/config.js`                           | Env-var getters with validation           |
| `app.py` (Flask factory)  | `src/app.js`                              | App factory, middleware, page routes      |
| `app.py` (all routes)     | `src/routes/api.js`                       | All `/api/*` endpoints                    |
| `sessions.py`             | `src/services/sessions.js`                | `/sessions` Adyen call                   |
| `payment_methods.py`      | `src/services/paymentMethods.js`          | `/paymentMethods` Adyen call              |
| `payments.py`             | `src/services/payments.js`                | `/payments` Adyen call                   |
| `payments_details.py`     | `src/services/paymentsDetails.js`         | `/paymentsDetails` Adyen call            |
| `cardDetails.py`          | `src/services/cardDetails.js`             | `/cardDetails` Adyen call                |
| *(implicit)*              | `src/adyenClient.js`                      | Shared Adyen client factory              |

## Key Python → Node.js concept differences

### Async/await vs synchronous
Python's `adyen` SDK calls are synchronous. Every equivalent here is `async/await`.
Always `await` service calls and wrap route handlers in `try/catch`, forwarding errors via `next(err)`.

### request.json → req.body
Flask auto-parses JSON bodies into `request.json`. In Express you must add the
`express.json()` middleware (already done in `app.js`), then read `req.body`.

### Templates: Jinja2 → EJS
Flask uses Jinja2 (`.html` files). Express uses EJS (`.ejs` files) here.
Variable syntax changes from `{{ variable }}` to `<%= variable %>`.
Rename your template files from `.html` → `.ejs` and update the delimiters.

### Route parameters
Flask: `@app.route('/cart/<flow>/<integration>')`
Express: `app.get('/cart/:flow/:integration')` → `req.params.flow`, `req.params.integration`

### Error handling
Flask uses `app.register_error_handler(404, ...)`.
Express uses middleware with 4 arguments `(err, req, res, next)` placed AFTER all routes.

### Static files
Flask serves `static/` automatically. Express needs:
`app.use(express.static(path.join(__dirname, '../static')))`

## Setup

```bash
cp .env.example .env        # fill in your Adyen credentials
npm install
npm run dev                 # nodemon auto-restarts on file changes
# or
npm start
```

## Project structure

```
adyen-express/
├── package.json
├── .env.example
├── static/                 # CSS, JS, images (same as Flask /static)
├── templates/              # EJS templates (same as Flask /templates)
│   └── components/
│       └── <flow>/
│           └── <integration>.ejs
└── src/
    ├── app.js              # Entry point + page routes
    ├── config.js           # Env-var helpers
    ├── adyenClient.js      # Shared Adyen CheckoutAPI factory
    ├── routes/
    │   └── api.js          # All /api/* endpoints
    └── services/
        ├── sessions.js
        ├── paymentMethods.js
        ├── payments.js
        ├── paymentsDetails.js
        └── cardDetails.js
```

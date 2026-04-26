// =============================================================================
// src/app.js
// Equivalent of: app.py  (the create_app() factory + __main__ block)
//
// WHAT THIS FILE DOES:
//   1. Creates the Express app and registers middleware
//   2. Defines page routes (home, cart, checkout, result pages)
//   3. Mounts the API router from routes/api.js
//   4. Registers error handlers
//   5. Starts the server
//
// CONCEPTS TO LEARN:
//   - express()  — creates the application (like Flask(__name__))
//   - app.use()  — registers middleware that runs on every request
//   - app.get() / app.post()  — register route handlers
//   - app.listen()  — starts the HTTP server (like web_app.run() in Flask)
//   - Middleware execution order matters: register in top-to-bottom order
// =============================================================================

const express = require("express");
const path    = require("path");

const { getPort, getAdyenClientKey } = require("./config");
const apiRouter = require("./routes/api");
const { adyenPaymentsDetails } = require("./services/paymentsDetails");

const WEB_VERSION = "6.32.0";


// ─── APP FACTORY ─────────────────────────────────────────────────────────────
function createApp() {

  // STEP 1 — Create the Express app.
  //   Flask: app = Flask(__name__)
  //   Node:  const app = express();
  // TODO: const app = express();


  // ── MIDDLEWARE ──────────────────────────────────────────────────────────────
  // Middleware runs before your route handlers. Order matters.

  // STEP 2 — Tell Express to parse incoming JSON bodies automatically.
  //   Without this, req.body is undefined for POST requests with JSON payloads.
  //   Flask did this automatically; Express requires an explicit line.
  //   Use: app.use(express.json())
  // TODO: app.use(express.json());

  // STEP 3 — Parse URL-encoded form bodies (needed for the redirect callback).
  //   Use: app.use(express.urlencoded({ extended: true }))
  // TODO: app.use(express.urlencoded({ extended: true }));

  // STEP 4 — Serve static files (CSS, JS, images) from the /static folder.
  //   Flask served /static automatically.
  //   Node: app.use(express.static(path.join(__dirname, "../static")))
  // TODO: app.use(express.static(path.join(__dirname, "../static")));


  // ── VIEW ENGINE ─────────────────────────────────────────────────────────────
  // Flask used Jinja2. Here we use EJS, which has similar syntax.
  // Jinja2: {{ variable }}  →  EJS: <%= variable %>
  // Jinja2: {% if %}        →  EJS: <% if() { %>

  // STEP 5 — Set EJS as the template engine and point it at the templates folder.
  //   app.set("view engine", "ejs")
  //   app.set("views", path.join(__dirname, "../templates"))
  // TODO: app.set("view engine", "ejs");
  // TODO: app.set("views", path.join(__dirname, "../templates"));


  // ── PAGE ROUTES ─────────────────────────────────────────────────────────────

  // STEP 6 — Home page  ( GET / )
  //   Flask: @app.route('/')  def home(): return render_template('home.html')
  //   Node:  app.get('/', (req, res) => res.render('home'))
  //   Note: res.render() automatically appends .ejs — you don't write 'home.ejs'
  // TODO: app.get("/", (req, res) => { res.render("home"); });


  // STEP 7 — Cart page  ( GET /cart/:flow/:integration )
  //   Flask: @app.route('/cart/<flow>/<integration>')
  //   Node:  app.get('/cart/:flow/:integration', ...)
  //   Read params with req.params.flow and req.params.integration
  //   Pass them to the template as the second argument to res.render():
  //     res.render("cart", { method: integration, flow })
  // TODO: app.get("/cart/:flow/:integration", (req, res) => { ... });


  // STEP 8 — Checkout page  ( GET /checkout/:flow/:integration )
  //   The template path is nested:  components/<flow>/<integration>
  //   You also need to pass clientKey and webVersion to the template.
  //   Use getAdyenClientKey() and the WEB_VERSION constant above.
  // TODO: app.get("/checkout/:flow/:integration", (req, res) => { ... });


  // ── RESULT PAGES ────────────────────────────────────────────────────────────
  // These mirror Flask's /result/* routes. The payment result comes in as a
  // query string parameter:  /result/success?paymentResult=Authorised
  // Read it with: req.query.paymentResult

  // STEP 9 — Success, failed, pending, error result pages.
  //   Flask: request.args.get('paymentResult')
  //   Node:  req.query.paymentResult
  // TODO: app.get("/result/success",  (req, res) => res.render("checkout-success", { response: req.query.paymentResult }));
  // TODO: app.get("/result/failed",   (req, res) => res.render("checkout-failed",  { response: req.query.paymentResult }));
  // TODO: app.get("/result/pending",  (req, res) => res.render("checkout-success", { response: req.query.paymentResult }));
  // TODO: app.get("/result/error",    (req, res) => res.render("checkout-failed",  { response: req.query.paymentResult }));


  // ── REDIRECT HANDLER ────────────────────────────────────────────────────────
  // Called by Adyen after a redirect-based payment (e.g. iDEAL, PayPal).
  // Flask used a single route for GET and POST. Express needs both wired.

  // STEP 10 — Write an async handleShopperRedirect function.
  //   a) For GET:  redirectData comes from req.query
  //      For POST: redirectData comes from req.body
  //   b) Build a details object:
  //      - if redirectData.redirectResult exists → { redirectResult: ... }
  //      - else if redirectData.payload exists   → { payload: ... }
  //      - else                                  → spread all of redirectData
  //   c) Await adyenPaymentsDetails({ details })
  //   d) Render checkout-success for Authorised / Pending / Received
  //      and checkout-failed for everything else
  //   e) Wrap in try/catch and render checkout-failed on error
  //
  // TODO: async function handleShopperRedirect(req, res) { ... }

  // STEP 11 — Register the function for both GET and POST.
  // TODO: app.get("/handleShopperRedirect",  handleShopperRedirect);
  // TODO: app.post("/handleShopperRedirect", handleShopperRedirect);


  // ── API ROUTES ───────────────────────────────────────────────────────────────
  // STEP 12 — Mount the API router.
  //   All routes defined in routes/api.js will be prefixed with "/api".
  //   Flask equivalent: all the @app.route('/api/...') decorators.
  //   app.use("/api", apiRouter)
  // TODO: app.use("/api", apiRouter);


  // ── 404 HANDLER ─────────────────────────────────────────────────────────────
  // STEP 13 — Add a catch-all 404 handler AFTER all other routes.
  //   Flask: app.register_error_handler(404, page_not_found)
  //   Node:  app.use((req, res) => res.status(404).render("error"))
  //   It must come last — Express tries routes in order and falls through to this.
  // TODO: app.use((req, res) => { res.status(404).render("error"); });


  // ── GLOBAL ERROR HANDLER ─────────────────────────────────────────────────────
  // STEP 14 — Add a global error handler AFTER the 404 handler.
  //   Express identifies error handlers by their 4-argument signature: (err, req, res, next)
  //   Any route that calls next(err) will land here.
  // TODO: app.use((err, req, res, next) => {
  //   console.error("Unhandled error:", err);
  //   res.status(500).json({ error: err.message });
  // });


  // STEP 15 — Return the configured app.
  // TODO: return app;
}


// ─── START THE SERVER ────────────────────────────────────────────────────────
// STEP 16 — Call createApp() and start listening on the configured port.
//   Flask: web_app.run(debug=True, port=get_port(), host='0.0.0.0')
//   Node:  app.listen(port, "0.0.0.0", () => console.log(`Running on http://localhost:${port}`))

// TODO: const app = createApp();
// TODO: const port = getPort();
// TODO: app.listen(port, "0.0.0.0", () => { console.log(`Running on http://localhost:${port}`); });

// Export for testing (equivalent of Flask's `if __name__ == '__main__':` guard)
// TODO: module.exports = app;

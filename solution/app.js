// app.js — equivalent of app.py
// Main Express application. Registers middleware, view engine, and all routes.

const express = require("express");
const path = require("path");
const { getPort, getAdyenClientKey } = require("./config");
const apiRouter = require("./routes/api");
const { adyenPaymentsDetails } = require("./services/paymentsDetails");

const WEB_VERSION = "6.32.0";

function createApp() {
  const app = express();

  // ── Middleware ─────────────────────────────────────────────────────────────
  app.use(express.json());          // parse application/json  (replaces Flask's request.json)
  app.use(express.urlencoded({ extended: true })); // parse form data (for redirect callbacks)

  // Serve static files from /static  (Flask does this automatically)
  app.use(express.static(path.join(__dirname, "../static")));

  // ── View engine ────────────────────────────────────────────────────────────
  // Express doesn't ship with a template engine; we use EJS as a lightweight
  // Jinja2 equivalent. Install with:  npm install ejs
  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "../templates")); // same folder name as Flask

  // ── Page routes ───────────────────────────────────────────────────────────

  // Home page
  app.get("/", (req, res) => {
    res.render("home"); // → templates/home.ejs
  });

  // Shopping cart
  // Flask: /cart/<flow>/<integration>
  app.get("/cart/:flow/:integration", (req, res) => {
    const { flow, integration } = req.params;
    res.render("cart", { method: integration, flow }); // → templates/cart.ejs
  });

  // Checkout page with component
  // Flask: /checkout/<flow>/<integration>
  app.get("/checkout/:flow/:integration", (req, res) => {
    const { flow, integration } = req.params;
    res.render(`components/${flow}/${integration}`, { // → templates/components/<flow>/<integration>.ejs
      method: integration,
      clientKey: getAdyenClientKey(),
      webVersion: WEB_VERSION,
    });
  });

  // ── Result pages ──────────────────────────────────────────────────────────

  app.get("/result/success", (req, res) => {
    res.render("checkout-success", { response: req.query.paymentResult });
  });

  app.get("/result/failed", (req, res) => {
    res.render("checkout-failed", { response: req.query.paymentResult });
  });

  app.get("/result/pending", (req, res) => {
    res.render("checkout-success", { response: req.query.paymentResult });
  });

  app.get("/result/error", (req, res) => {
    res.render("checkout-failed", { response: req.query.paymentResult });
  });

  // ── Redirect handler (3DS / APM redirect flow) ───────────────────────────
  // Flask handles both GET and POST on the same route; Express needs them wired separately.
  async function handleShopperRedirect(req, res) {
    console.log("/handleShopperRedirect", req.method);

    // GET params come from req.query; POST form fields come from req.body
    const redirectData = req.method === "GET" ? req.query : req.body;
    console.log(redirectData);

    const details = {};
    if (redirectData.redirectResult) {
      details.redirectResult = redirectData.redirectResult;
    } else if (redirectData.payload) {
      details.payload = redirectData.payload;
    } else {
      Object.assign(details, redirectData);
    }

    try {
      const response = await adyenPaymentsDetails({ details });
      console.log("/paymentDetails response:", response);

      if (response.resultCode === "Authorised") {
        return res.render("checkout-success", { response });
      } else if (["Pending", "Received"].includes(response.resultCode)) {
        return res.render("checkout-success", { response });
      } else {
        return res.render("checkout-failed", { response });
      }
    } catch (err) {
      console.error("handleShopperRedirect error:", err);
      res.render("checkout-failed", {});
    }
  }

  app.get("/handleShopperRedirect", handleShopperRedirect);
  app.post("/handleShopperRedirect", handleShopperRedirect);

  // ── API routes (all /api/* endpoints live in routes/api.js) ──────────────
  app.use("/api", apiRouter);

  // ── Favicon ───────────────────────────────────────────────────────────────
  app.get("/favicon.ico", (req, res) => {
    res.sendFile(path.join(__dirname, "../static/img/favicon.ico"));
  });

  // ── 404 handler ───────────────────────────────────────────────────────────
  // Must come AFTER all routes so it only fires when nothing matched.
  app.use((req, res) => {
    res.status(404).render("error");
  });

  // ── Global error handler ──────────────────────────────────────────────────
  // Express recognises a 4-argument middleware as an error handler.
  // All next(err) calls in route handlers land here.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: err.message });
  });

  return app;
}

// ── Start server ──────────────────────────────────────────────────────────────
const app = createApp();
const port = getPort();

app.listen(port, "0.0.0.0", () => {
  console.log(`Running on http://localhost:${port}`);
});

module.exports = app; // export for testing

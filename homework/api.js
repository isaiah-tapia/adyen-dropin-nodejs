// =============================================================================
// src/routes/api.js
// Equivalent of: all @app.route('/api/...') handlers in app.py
//
// WHAT THIS FILE DOES:
//   Defines every /api/* HTTP endpoint using an Express Router.
//   A Router is a mini-app that only handles routes — it gets mounted in
//   app.js with:  app.use("/api", apiRouter)
//
// CONCEPTS TO LEARN:
//   - express.Router()  — groups related routes into one file
//   - async route handlers + try/catch + next(err) for error propagation
//   - req.body  — the parsed JSON request body (Flask's request.json)
//   - res.json()  — sends a JSON response (Flask's return jsonify(...))
//   - res.sendStatus(code)  — sends a status-only response
// =============================================================================

const express = require("express");
const axios = require("axios");
const { Client, Config, CheckoutAPI, HMACValidator } = require("@adyen/api-library");

// STEP 1 — Create a Router instance.
//   In Flask every route was registered directly on the app object.
//   In Express, you create a Router and attach routes to it, then export it.
const router = express.Router();

// STEP 2 — Import the service functions you built in /services/.
const { adyenSessions }        = require("../services/sessions");
const { adyenPaymentMethods }  = require("../services/paymentMethods");
const { adyenPayments }        = require("../services/payments");
const { adyenPaymentsDetails } = require("../services/paymentsDetails");
const { adyenCardDetails }     = require("../services/cardDetails");
const { getAdyenApiKey, getAdyenMerchantAccount, getAdyenHmacKey } = require("../config");


// ─── HELPER ─────────────────────────────────────────────────────────────────
// Builds a one-off Adyen CheckoutAPI client for routes that need it directly.
function makeClient() {
  const config = new Config();
  config.apiKey = getAdyenApiKey();
  config.environment = "TEST";
  return new CheckoutAPI(new Client({ config }));
}


// ─── ROUTE 1: POST /api/sessions ────────────────────────────────────────────
// Equivalent of Python:
//   @app.route('/api/sessions', methods=['POST'])
//   def sessions(): return adyen_sessions(host_url)
//
// In Express, the route path is relative to where the router is mounted ("/api"),
// so you write "/sessions" not "/api/sessions".

router.post("/sessions", async (req, res, next) => {
  try {
    // STEP 3 — Reconstruct the host URL from the incoming request.
    //   Flask used:  host_url = request.host_url
    //   Node uses:   `${req.protocol}://${req.get("host")}/`
    // TODO: const hostUrl = ...

    // STEP 4 — Call adyenSessions(hostUrl) and await the result.
    // TODO: const result = await adyenSessions(hostUrl);

    // STEP 5 — Send the result as JSON.
    //   Flask used:  return result  (Flask serialised it automatically)
    //   Express:     res.json(result)
    // TODO: res.json(result);
  } catch (err) {
    // STEP 6 — Always forward errors to Express's error handler via next(err).
    //   This is the Express equivalent of Flask's built-in exception handling.
    next(err);
  }
});


// ─── ROUTE 2: POST /api/paymentMethods ──────────────────────────────────────
router.post("/paymentMethods", async (req, res, next) => {
  try {
    // STEP 7 — Read the JSON body and log it.
    //   Flask used:  data = request.json
    //   Node:        const data = req.body   (express.json() middleware parses it)
    // TODO: const data = req.body;
    // TODO: console.log(data);

    // STEP 8 — Call adyenPaymentMethods(data) and send the result.
    // TODO: const result = await adyenPaymentMethods(data);
    // TODO: res.json(result);
  } catch (err) {
    next(err);
  }
});


// ─── ROUTE 3: POST /api/payments ────────────────────────────────────────────
router.post("/payments", async (req, res, next) => {
  try {
    // STEP 9 — Read and log the body.
    // TODO: const data = req.body;
    // TODO: console.log(data);

    // STEP 10 — Check if we need to call /cardDetails first.
    //   The Python code did this for "scheme" cards with no stored token or raw PAN.
    //   Translate this condition:
    //     pm.type === "scheme" && !pm.srcScheme && !pm.storedPaymentMethodId && !pm.number
    //
    // TODO: const pm = data.paymentMethod || {};
    // TODO: const isPlainScheme = (pm.type === "scheme" && !pm.srcScheme && !pm.storedPaymentMethodId && !pm.number);
    //
    // TODO: if (isPlainScheme) {
    //   const cardDetailsResponse = await adyenCardDetails({ encryptedCardNumber: pm.encryptedCardNumber });
    //   console.log("cardDetails response:", cardDetailsResponse);
    //   // TODO: add your own fundingSource / issuingCountry validation logic here
    // }

    // STEP 11 — Call adyenPayments and respond.
    // TODO: const result = await adyenPayments(data);
    // TODO: res.json(result);
  } catch (err) {
    next(err);
  }
});


// ─── ROUTE 4: POST /api/paymentsDetails ─────────────────────────────────────
router.post("/paymentsDetails", async (req, res, next) => {
  try {
    // STEP 12 — Read the body, call the service, respond.
    // TODO: console.log(req.body);
    // TODO: const result = await adyenPaymentsDetails(req.body);
    // TODO: res.json(result);
  } catch (err) {
    next(err);
  }
});


// ─── ROUTE 5: POST /api/shippingMethods ─────────────────────────────────────
// This route calculates shipping options and calls Adyen's PayPal updateOrder API.
router.post("/shippingMethods", async (req, res, next) => {
  try {
    const body = req.body;
    console.log(body);

    // STEP 13 — Determine the flow ("advanced" or "sessions") and the amount.
    //   Python: if request.json['amount']: flow = 'advanced'
    //   Python: amount = request.json.get('sessionAmount', request.json.get('amount'))
    // TODO: let flow = "sessions";
    // TODO: if (body.amount) flow = "advanced";
    // TODO: const amount = body.sessionAmount || body.amount;

    // STEP 14 — Define the three shipping method objects (copy from app.py).
    //   Use amount.currency for the currency field.
    // TODO: let availableShippingMethods = [ ... ];

    // STEP 15 — Read paymentData and selectedShippingOption from the body.
    // TODO: const paymentData = body.paymentData;
    // TODO: const selectedShippingMethod = body.data?.selectedShippingOption;
    //   (The ?. is optional chaining — safely reads nested properties without crashing)

    // STEP 16 — If no shipping method is selected yet, filter by country.
    //   Python: if not selected_shipping_method: if country_code.lower() is not "US"
    // TODO: if (!selectedShippingMethod) {
    //   const countryCode = body.data?.shippingAddress?.countryCode;
    //   if (countryCode?.toUpperCase() !== "US") { remove the third option }
    // } else {
    //   update the "selected" field on each method to match the chosen id
    // }

    // STEP 17 — Find the active shipping method (selected === "true").
    // TODO: const activeShippingMethod = availableShippingMethods.find(m => m.selected === "true");

    // STEP 18 — Build the updateRequest object.
    //   It differs based on flow: "advanced" uses pspReference, "sessions" uses sessionId.
    // TODO: const updateRequest = flow === "advanced" ? { pspReference: ..., ... } : { sessionId: ..., ... };

    // STEP 19 — POST to Adyen's PayPal updateOrder endpoint using axios.
    //   Python: requests.post(url=..., json=..., headers={'X-API-KEY': apiKey})
    //   Node:   axios.post(url, data, { headers: { 'X-API-KEY': ... } })
    //   Note: axios wraps the response in a `.data` property.
    // TODO: const { data: adyenResult } = await axios.post("https://checkout-test.adyen.com/v71/paypal/updateOrder", updateRequest, { headers: { "X-API-KEY": getAdyenApiKey() } });
    // TODO: res.json(adyenResult);
  } catch (err) {
    next(err);
  }
});


// ─── ROUTE 6: POST /api/removePaymentMethod ──────────────────────────────────
router.post("/removePaymentMethod", async (req, res, next) => {
  try {
    // STEP 20 — Destructure shopperReference and storedPaymentMethodId from req.body.
    // TODO: const { shopperReference, storedPaymentMethodId } = req.body;

    // STEP 21 — Build a raw Adyen client (not CheckoutAPI — this uses RecurringAPI).
    //   See the completed solution if you're unsure of the import.
    // TODO: const client = makeClient(); // already imported above
    // TODO: ... call the delete token API

    // STEP 22 — On success send 200; on error send 422.
    //   Python: return Response(status=200)
    //   Node:   res.sendStatus(200)
  } catch (err) {
    console.error("removePaymentMethod failed:", err.message);
    res.sendStatus(422);
  }
});


// ─── ROUTE 7: POST /api/createOrder ─────────────────────────────────────────
router.post("/createOrder", async (req, res, next) => {
  try {
    // STEP 23 — Build a client, add merchantAccount to req.body, call OrdersApi.orders().
    // TODO: const checkout = makeClient();
    // TODO: const request = { ...req.body, merchantAccount: getAdyenMerchantAccount() };
    // TODO: const result = await checkout.OrdersApi.orders(request);
    // TODO: res.json(result);
  } catch (err) {
    next(err);
  }
});


// ─── ROUTE 8: POST /api/paymentMethods/balance ───────────────────────────────
router.post("/paymentMethods/balance", async (req, res, next) => {
  try {
    // STEP 24 — Same pattern as createOrder, but call OrdersApi.getBalanceOfGiftCard().
    // TODO: ...
  } catch (err) {
    next(err);
  }
});


// ─── ROUTE 9: POST /api/orders/cancel ────────────────────────────────────────
router.post("/orders/cancel", async (req, res, next) => {
  try {
    // STEP 25 — Same pattern, call OrdersApi.cancelOrder().
    // TODO: ...
  } catch (err) {
    next(err);
  }
});


// ─── ROUTE 10: POST /api/webhooks/notifications ──────────────────────────────
// Adyen calls this endpoint to deliver payment outcome events.
router.post("/webhooks/notifications", (req, res) => {
  // STEP 26 — Read the first notification from req.body.notificationItems.
  //   Python: notifications = request.json['notificationItems']
  //           notification  = notifications[0]
  // TODO: const notifications = req.body?.notificationItems;
  // TODO: const notification = notifications[0];
  // TODO: const item = notification.NotificationRequestItem;

  // STEP 27 — Validate the HMAC signature using HMACValidator.
  //   Python: is_valid_hmac_notification(notification['NotificationRequestItem'], get_adyen_hmac_key())
  //   Node:   new HMACValidator().validateHMAC(item, getAdyenHmacKey())
  // TODO: const validator = new HMACValidator();
  // TODO: if (validator.validateHMAC(item, getAdyenHmacKey())) {
  //   consumeEvent(notification);
  //   res.sendStatus(202);
  // } else {
  //   res.status(401).send("Invalid HMAC signature");
  // }
});

// Called after HMAC validation — add your DB / queue logic here.
function consumeEvent(notification) {
  const item = notification.NotificationRequestItem;
  console.log(`consumeEvent merchantReference: ${item.merchantReference} result? ${item.success}`);
  // TODO: persist to DB, push to queue, etc.
}


// STEP 28 — Export the router so app.js can mount it.
module.exports = router;

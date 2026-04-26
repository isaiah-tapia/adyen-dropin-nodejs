// routes/api.js
// All /api/* endpoints — mirrors the Flask routes in app.py.
// Each handler is async so errors propagate cleanly to next(err).

const express = require("express");
const axios = require("axios");
const { Client, Config, CheckoutAPI, RecurringAPI, HMACValidator } = require("@adyen/api-library");

const router = express.Router();

const { adyenSessions } = require("../services/sessions");
const { adyenPaymentMethods } = require("../services/paymentMethods");
const { adyenPayments } = require("../services/payments");
const { adyenPaymentsDetails } = require("../services/paymentsDetails");
const { adyenCardDetails } = require("../services/cardDetails");
const {
  getAdyenApiKey,
  getAdyenMerchantAccount,
  getAdyenHmacKey,
} = require("../config");

// ─── Helper: shared Adyen client (for one-off calls inside routes) ───────────
function makeClient() {
  const config = new Config();
  config.apiKey = getAdyenApiKey();
  config.environment = "TEST";
  return new Client({ config });
}

// ─── POST /api/sessions ──────────────────────────────────────────────────────
router.post("/sessions", async (req, res, next) => {
  try {
    // req.protocol + "://" + req.get("host") + "/" reconstructs the host URL
    const hostUrl = `${req.protocol}://${req.get("host")}/`;
    const result = await adyenSessions(hostUrl);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/paymentMethods ────────────────────────────────────────────────
router.post("/paymentMethods", async (req, res, next) => {
  try {
    console.log(req.body);
    const result = await adyenPaymentMethods(req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/payments ──────────────────────────────────────────────────────
router.post("/payments", async (req, res, next) => {
  try {
    const data = req.body;
    console.log(data);

    // Mirror the Python card-details pre-check before calling /payments.
    // For a plain "scheme" card (no stored token, no raw PAN) we first call
    // /cardDetails so we can inspect fundingSource, issuingCountryCode, etc.
    const pm = data.paymentMethod || {};
    const isPlainScheme =
      pm.type === "scheme" &&
      !pm.srcScheme &&
      !pm.storedPaymentMethodId &&
      !pm.number;

    if (isPlainScheme) {
      const cardDetailsResponse = await adyenCardDetails({
        encryptedCardNumber: pm.encryptedCardNumber,
      });
      // e.g. { brands: [{ supported: true, type: "mc" }], fundingSource: "PREPAID", ... }
      console.log("cardDetails response:", cardDetailsResponse);

      // TODO: add logic here to reject unsupported funding sources
      // e.g. if (cardDetailsResponse.fundingSource === "PREPAID") return res.status(400).json({ error: "..." });
    }

    const result = await adyenPayments(data);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/paymentsDetails ───────────────────────────────────────────────
router.post("/paymentsDetails", async (req, res, next) => {
  try {
    console.log(req.body);
    const result = await adyenPaymentsDetails(req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/shippingMethods ───────────────────────────────────────────────
router.post("/shippingMethods", async (req, res, next) => {
  try {
    const body = req.body;
    console.log(body);

    // Determine flow (advanced vs sessions)
    let flow = "sessions";
    if (body.amount) flow = "advanced";

    const amount = body.sessionAmount || body.amount;
    console.log("amount:", amount);

    let availableShippingMethods = [
      { reference: "1", description: "Express Shipping",       type: "Shipping", amount: { currency: amount.currency, value: 1000 }, selected: "false" },
      { reference: "2", description: "Standard Ground",        type: "Shipping", amount: { currency: amount.currency, value:  500 }, selected: "true"  },
      { reference: "3", description: "Super Express Shipping", type: "Shipping", amount: { currency: amount.currency, value: 1500 }, selected: "false" },
    ];

    const paymentData = body.paymentData;
    const selectedShippingMethod = body.data?.selectedShippingOption;

    if (!selectedShippingMethod) {
      const countryCode = body.data?.shippingAddress?.countryCode;
      // Remove super-express outside the US (mirrors the Python logic)
      if (countryCode?.toUpperCase() !== "US") {
        availableShippingMethods = availableShippingMethods.slice(0, 2);
      }
    } else {
      // Update which method is "selected"
      availableShippingMethods = availableShippingMethods.map((m) => ({
        ...m,
        selected: m.reference === selectedShippingMethod.id ? "true" : "false",
      }));
    }

    const activeShippingMethod = availableShippingMethods.find(
      (m) => m.selected === "true"
    );

    const updateRequest =
      flow === "advanced"
        ? {
            pspReference: body.pspReference,
            paymentData,
            amount: {
              currency: amount.currency,
              value: activeShippingMethod.amount.value + parseInt(amount.value),
            },
            deliveryMethods: availableShippingMethods,
          }
        : {
            sessionId: body.sessionId,
            paymentData,
            amount: {
              currency: amount.currency,
              value: activeShippingMethod.amount.value + parseInt(amount.value),
            },
            deliveryMethods: availableShippingMethods,
          };

    console.log("update/paypalOrder request:\n", updateRequest);

    const { data: adyenResult } = await axios.post(
      "https://checkout-test.adyen.com/v71/paypal/updateOrder",
      updateRequest,
      { headers: { "X-API-KEY": getAdyenApiKey() } }
    );

    console.log("update/paypalOrder response:\n", adyenResult);
    res.json(adyenResult);
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/removePaymentMethod ──────────────────────────────────────────
router.post("/removePaymentMethod", async (req, res, next) => {
  try {
    const { shopperReference, storedPaymentMethodId } = req.body;

    const client = makeClient();
    const recurringApi = new RecurringAPI(client);

    await recurringApi.deleteTokenForStoredPaymentDetails(storedPaymentMethodId, {
      merchantAccount: getAdyenMerchantAccount(),
      shopperReference,
    });

    console.log(`DELETE storedPaymentMethods/${storedPaymentMethodId} | SUCCESS`);
    res.sendStatus(200);
  } catch (err) {
    console.error(`DELETE stored payment method | FAILED: ${err.message}`);
    res.sendStatus(422);
  }
});

// ─── POST /api/createOrder ───────────────────────────────────────────────────
router.post("/createOrder", async (req, res, next) => {
  try {
    const client = makeClient();
    const checkout = new CheckoutAPI(client);

    const request = { ...req.body, merchantAccount: getAdyenMerchantAccount() };
    const result = await checkout.OrdersApi.orders(request);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/paymentMethods/balance ────────────────────────────────────────
router.post("/paymentMethods/balance", async (req, res, next) => {
  try {
    const client = makeClient();
    const checkout = new CheckoutAPI(client);

    const request = { ...req.body, merchantAccount: getAdyenMerchantAccount() };
    const result = await checkout.OrdersApi.getBalanceOfGiftCard(request);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/orders/cancel ─────────────────────────────────────────────────
router.post("/orders/cancel", async (req, res, next) => {
  try {
    const client = makeClient();
    const checkout = new CheckoutAPI(client);

    const request = { ...req.body, merchantAccount: getAdyenMerchantAccount() };
    const result = await checkout.OrdersApi.cancelOrder(request);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/webhooks/notifications ────────────────────────────────────────
router.post("/webhooks/notifications", (req, res) => {
  const notifications = req.body?.notificationItems;
  if (!notifications?.length) {
    return res.status(400).send("No notification items");
  }

  const notification = notifications[0];
  const item = notification.NotificationRequestItem;

  // Validate HMAC signature
  const validator = new HMACValidator();
  if (validator.validateHMAC(item, getAdyenHmacKey())) {
    consumeEvent(notification); // process asynchronously
    res.sendStatus(202);
  } else {
    console.error("Invalid HMAC signature");
    res.status(401).send("Invalid HMAC signature");
  }
});

// Async event processor (add DB/queue logic here)
function consumeEvent(notification) {
  const item = notification.NotificationRequestItem;
  console.log(
    `consumeEvent merchantReference: ${item.merchantReference} result? ${item.success}`
  );
  // TODO: persist to DB, push to queue, trigger fulfillment, etc.
}

module.exports = router;

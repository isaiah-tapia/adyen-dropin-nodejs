// =============================================================================
// src/services/payments.js
// Equivalent of: payments.py
//
// WHAT THIS FILE DOES:
//   Calls the Adyen /payments endpoint to initiate a payment.
// =============================================================================

const { createAdyenClient } = require("../adyenClient");
const { getAdyenMerchantAccount } = require("../config");

async function adyenPayments(data) {
  // STEP 1 — Create the Adyen client.
  // TODO: const checkout = createAdyenClient();

  // STEP 2 — Build the request, adding merchantAccount to the incoming data.
  // TODO: const request = { ...data, merchantAccount: getAdyenMerchantAccount() };

  // STEP 3 — Log the request.
  // TODO: console.log("/payments request:\n", request);

  // STEP 4 — Await the API call.
  //   Node: checkout.PaymentsApi.payments(request)
  // TODO: const result = await checkout.PaymentsApi.payments(request);

  // STEP 5 — Log and return.
  // TODO: console.log and return result
}

module.exports = { adyenPayments };

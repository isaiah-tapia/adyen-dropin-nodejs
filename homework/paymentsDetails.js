// =============================================================================
// src/services/paymentsDetails.js
// Equivalent of: payments_details.py
//
// WHAT THIS FILE DOES:
//   Calls the Adyen /paymentsDetails endpoint to submit additional payment
//   details (e.g. 3DS challenge result, redirect result).
//   Note: unlike the other services, this one does NOT add merchantAccount
//   to the request — the Adyen API does not require it here.
// =============================================================================

const { createAdyenClient } = require("../adyenClient");

async function adyenPaymentsDetails(data) {
  // STEP 1 — Create the Adyen client.
  // TODO: const checkout = createAdyenClient();

  // STEP 2 — Log the incoming data.
  // TODO: console.log("/paymentsDetails request:\n", data);

  // STEP 3 — Await the API call passing data directly (no merchantAccount needed).
  //   Node: checkout.PaymentsApi.paymentsDetails(data)
  // TODO: const result = await checkout.PaymentsApi.paymentsDetails(data);

  // STEP 4 — Log and return.
  // TODO: console.log and return result
}

module.exports = { adyenPaymentsDetails };

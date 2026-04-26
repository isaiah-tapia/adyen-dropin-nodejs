// =============================================================================
// src/services/paymentMethods.js
// Equivalent of: payment_methods.py
//
// WHAT THIS FILE DOES:
//   Calls the Adyen /paymentMethods endpoint to fetch available payment methods
//   for a given shopper / country / amount combination.
//
// CONCEPTS TO LEARN:
//   - Spread operator to merge objects:
//       const request = { ...data, merchantAccount: "..." }
//     This is equivalent to Python's:
//       request = data.copy(); request['merchantAccount'] = '...'
// =============================================================================

const { createAdyenClient } = require("../adyenClient");
const { getAdyenMerchantAccount } = require("../config");

async function adyenPaymentMethods(data) {
  // STEP 1 — Create the Adyen client.
  // TODO: const checkout = createAdyenClient();

  // STEP 2 — Build the request by merging `data` with the merchantAccount.
  //   Use the spread operator:
  //   TODO: const request = { ...data, merchantAccount: getAdyenMerchantAccount() };

  // STEP 3 — Log the request.
  // TODO: console.log("/paymentMethods request:\n", request);

  // STEP 4 — Await the Adyen API call.
  //   Python: adyen.checkout.payments_api.payment_methods(request)
  //   Node:   checkout.PaymentsApi.paymentMethods(request)
  // TODO: const result = await checkout.PaymentsApi.paymentMethods(request);

  // STEP 5 — Log and return the result.
  // TODO: console.log and return result
}

module.exports = { adyenPaymentMethods };

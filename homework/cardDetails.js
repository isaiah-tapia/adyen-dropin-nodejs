// =============================================================================
// src/services/cardDetails.js
// Equivalent of: cardDetails.py
//
// WHAT THIS FILE DOES:
//   Calls the Adyen /cardDetails endpoint to get card brand / funding source
//   info for an encrypted card number before authorising a payment.
//   This is used by the /payments route to pre-check card eligibility.
// =============================================================================

const { createAdyenClient } = require("../adyenClient");
const { getAdyenMerchantAccount } = require("../config");

async function adyenCardDetails(data) {
  // STEP 1 — Create the Adyen client.
  // TODO: const checkout = createAdyenClient();

  // STEP 2 — Build the request, adding merchantAccount.
  // TODO: const request = { ...data, merchantAccount: getAdyenMerchantAccount() };

  // STEP 3 — Log the request.
  // TODO: console.log("/cardDetails request:\n", request);

  // STEP 4 — Await the API call.
  //   Node: checkout.PaymentsApi.cardDetails(request)
  // TODO: const result = await checkout.PaymentsApi.cardDetails(request);

  // STEP 5 — Log and return.
  // TODO: console.log and return result
}

module.exports = { adyenCardDetails };

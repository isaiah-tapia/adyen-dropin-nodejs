// =============================================================================
// src/services/sessions.js
// Equivalent of: sessions.py
//
// WHAT THIS FILE DOES:
//   Calls the Adyen /sessions endpoint to create a payment session.
//   The Python version was a synchronous function. Here it must be async
//   because all Node.js I/O (network calls) is non-blocking.
//
// CONCEPTS TO LEARN:
//   - async / await  — Node's way of handling asynchronous operations
//   - Spread operator  { ...obj }  — merges objects (like {**dict} in Python)
// =============================================================================

// STEP 1 — Import createAdyenClient and the two config helpers you need.
const { createAdyenClient } = require("../adyenClient");
const { getAdyenMerchantAccount } = require("../config");


// STEP 2 — Declare the function as async.
//   In Python:  def adyen_sessions(host_url):
//   In Node:    async function adyenSessions(hostUrl) { ... }
//
// STEP 3 — Inside the function, call createAdyenClient() to get a checkout object.
//   const checkout = createAdyenClient();
//
// STEP 4 — Build the request object (copy the structure from sessions.py).
//   Key difference: use hostUrl (the parameter) to build the returnUrl.
//   Template literal syntax:  `${hostUrl}handleShopperRedirect?shopperOrder=myRef`
//
// STEP 5 — Call the Adyen API and await the result.
//   Python:  result = adyen.checkout.payments_api.sessions(request)
//   Node:    const result = await checkout.PaymentsApi.sessions(request);
//
// STEP 6 — Log the response (console.log) and return the result.

async function adyenSessions(hostUrl) {
  // TODO: STEP 3 — create the Adyen client
  // TODO: STEP 4 — build the request object (see sessions.py for the shape)
  //   Remember to set merchantAccount using getAdyenMerchantAccount()
  //   and build returnUrl using the hostUrl parameter
  // TODO: STEP 5 — await the API call:  checkout.PaymentsApi.sessions(request)
  // TODO: STEP 6 — console.log the result, then return it
}


// STEP 7 — Export the function.
module.exports = { adyenSessions };

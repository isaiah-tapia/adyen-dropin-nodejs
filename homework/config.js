// =============================================================================
// src/config.js
// Equivalent of: config.py
//
// WHAT THIS FILE DOES:
//   Reads environment variables from your .env file and exposes them as
//   functions that the rest of the app can call. If a required variable is
//   missing, the function throws an error immediately so you find out fast.
//
// CONCEPTS TO LEARN:
//   - process.env   — Node's way of reading environment variables (like os.environ in Python)
//   - require('dotenv').config()  — loads your .env file into process.env
//   - module.exports  — how Node shares functions between files (like Python imports)
// =============================================================================

// STEP 1 — Load the .env file.
//   This must be called before any process.env.X reads below.
//   In Python this was:  load_dotenv(find_dotenv())
require("dotenv").config();


// STEP 2 — Write a getter for the server port.
//   Return process.env.PORT, but fall back to 8080 if it isn't set.
//   In Python this was:  return os.environ.get("PORT", 8080)
function getPort() {
  // TODO: return process.env.PORT, defaulting to 8080 if not set
  //       Hint: use the  ||  operator:  return process.env.PORT || 8080;
}


// STEP 3 — Write a getter for the Adyen Merchant Account.
//   If the env variable is missing, throw an Error with a helpful message.
//   In Python this was:
//     if not adyen_merchant_account: raise Exception("Missing ADYEN_MERCHANT_ACCOUNT")
function getAdyenMerchantAccount() {
  // TODO: read process.env.ADYEN_MERCHANT_ACCOUNT into a variable
  // TODO: if the variable is falsy, throw new Error("Missing ADYEN_MERCHANT_ACCOUNT in .env")
  // TODO: otherwise return the variable
}


// STEP 4 — Write a getter for the Adyen API Key.
//   Same pattern as STEP 3. The env variable name is ADYEN_API_KEY.
function getAdyenApiKey() {
  // TODO: same pattern as getAdyenMerchantAccount(), but for ADYEN_API_KEY
}


// STEP 5 — Write a getter for the Adyen Client Key.
//   Same pattern. Env variable: ADYEN_CLIENT_KEY.
function getAdyenClientKey() {
  // TODO: same pattern — ADYEN_CLIENT_KEY
}


// STEP 6 — Write a getter for the Adyen HMAC Key (used to validate webhooks).
//   Env variable: ADYEN_HMAC_KEY.
function getAdyenHmacKey() {
  // TODO: same pattern — ADYEN_HMAC_KEY
}


// STEP 7 — Write a getter for the Checkout API version string (e.g. "v71").
//   Env variable: CHECKOUT_API_VERSION.
function getAdyenCheckoutApiVersion() {
  // TODO: same pattern — CHECKOUT_API_VERSION
}


// STEP 8 — Export all functions so other files can import them.
//   In Python you just imported the function from the module.
//   In Node you must explicitly list what you want to expose.
//   Syntax:  module.exports = { functionName, anotherFunction, ... };
module.exports = {
  // TODO: list every function defined above
};

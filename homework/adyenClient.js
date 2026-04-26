// =============================================================================
// src/adyenClient.js
// (No direct Python equivalent — this replaces the 4 repeated setup lines
//  that appeared at the top of every Python service file.)
//
// WHAT THIS FILE DOES:
//   Creates and returns a ready-to-use Adyen CheckoutAPI object.
//   By centralising this, every service file just calls createAdyenClient()
//   instead of repeating the same setup code.
//
// CONCEPTS TO LEARN:
//   - Destructuring imports:  const { Client, Config } = require("...")
//   - Factory functions: a function whose job is to build and return an object
// =============================================================================

// STEP 1 — Import the three things you need from the Adyen library.
//   In Python this was:  import Adyen
//   In Node the package is @adyen/api-library and exposes named exports.
//   You need: Client, Config, CheckoutAPI
const { Client, Config, CheckoutAPI } = require("@adyen/api-library");

// STEP 2 — Import your getAdyenApiKey helper from config.js.
//   Use a relative path:  require("./config")
//   Then destructure just the function you need.
const { getAdyenApiKey } = require("./config");


// STEP 3 — Write the factory function.
//   It should:
//     a) create a new Config object
//     b) set config.apiKey  to the value returned by getAdyenApiKey()
//     c) set config.environment to "TEST"  (change to "LIVE" for production)
//     d) create a new Client using  new Client({ config })
//     e) return  new CheckoutAPI(client)
function createAdyenClient() {
  // TODO: step a — const config = new Config();
  // TODO: step b — config.apiKey = ...
  // TODO: step c — config.environment = ...
  // TODO: step d — const client = new Client({ config });
  // TODO: step e — return new CheckoutAPI(client);
}


// STEP 4 — Export the factory function.
module.exports = { createAdyenClient };

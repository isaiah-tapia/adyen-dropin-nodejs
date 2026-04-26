// adyenClient.js
// Factory that returns a configured Adyen CheckoutAPI instance.
// In Python each service re-instantiated Adyen.Adyen() with the same
// four lines of setup — this module centralises that boilerplate.

const { Client, Config, CheckoutAPI } = require("@adyen/api-library");
const { getAdyenApiKey } = require("./config");

function createAdyenClient() {
  const config = new Config();
  config.apiKey = getAdyenApiKey();
  config.environment = "TEST"; // change to "LIVE" for production

  const client = new Client({ config });
  return new CheckoutAPI(client);
}

module.exports = { createAdyenClient };

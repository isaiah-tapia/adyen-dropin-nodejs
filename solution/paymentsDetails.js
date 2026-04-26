// services/paymentsDetails.js — equivalent of payments_details.py

const { createAdyenClient } = require("../adyenClient");

async function adyenPaymentsDetails(data) {
  const checkout = createAdyenClient();

  console.log("/paymentsDetails request:\n", data);
  const result = await checkout.PaymentsApi.paymentsDetails(data);
  console.log("/paymentsDetails response:\n", result);
  return result;
}

module.exports = { adyenPaymentsDetails };

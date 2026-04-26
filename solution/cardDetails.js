// services/cardDetails.js — equivalent of cardDetails.py

const { createAdyenClient } = require("../adyenClient");
const { getAdyenMerchantAccount } = require("../config");

async function adyenCardDetails(data) {
  const checkout = createAdyenClient();
  const request = { ...data, merchantAccount: getAdyenMerchantAccount() };

  console.log("/cardDetails request:\n", request);
  const result = await checkout.PaymentsApi.cardDetails(request);
  console.log("/cardDetails response:\n", result);
  return result;
}

module.exports = { adyenCardDetails };

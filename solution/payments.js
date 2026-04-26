// services/payments.js — equivalent of payments.py

const { createAdyenClient } = require("../adyenClient");
const { getAdyenMerchantAccount } = require("../config");

async function adyenPayments(data) {
  const checkout = createAdyenClient();
  const request = { ...data, merchantAccount: getAdyenMerchantAccount() };

  console.log("/payments request:\n", request);
  const result = await checkout.PaymentsApi.payments(request);
  console.log("/payments response:\n", result);
  return result;
}

module.exports = { adyenPayments };

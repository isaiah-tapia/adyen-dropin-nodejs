// services/paymentMethods.js — equivalent of payment_methods.py

const { createAdyenClient } = require("../adyenClient");
const { getAdyenMerchantAccount } = require("../config");

async function adyenPaymentMethods(data) {
  const checkout = createAdyenClient();
  const request = { ...data, merchantAccount: getAdyenMerchantAccount() };

  console.log("/paymentMethods request:\n", request);
  const result = await checkout.PaymentsApi.paymentMethods(request);
  console.log("/paymentMethods response:\n", result);
  return result;
}

module.exports = { adyenPaymentMethods };

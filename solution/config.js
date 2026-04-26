// config.js — equivalent of config.py
// Loads environment variables and exposes typed getters.
require("dotenv").config();

function getPort() {
  return process.env.PORT || 8080;
}

function getAdyenMerchantAccount() {
  const value = process.env.ADYEN_MERCHANT_ACCOUNT;
  if (!value) throw new Error("Missing ADYEN_MERCHANT_ACCOUNT in .env");
  return value;
}

function getAdyenApiKey() {
  const value = process.env.ADYEN_API_KEY;
  if (!value) throw new Error("Missing ADYEN_API_KEY in .env");
  return value;
}

function getAdyenClientKey() {
  const value = process.env.ADYEN_CLIENT_KEY;
  if (!value) throw new Error("Missing ADYEN_CLIENT_KEY in .env");
  return value;
}

function getAdyenHmacKey() {
  const value = process.env.ADYEN_HMAC_KEY;
  if (!value) throw new Error("Missing ADYEN_HMAC_KEY in .env");
  return value;
}

function getAdyenCheckoutApiVersion() {
  const value = process.env.CHECKOUT_API_VERSION;
  if (!value) throw new Error("Missing CHECKOUT_API_VERSION in .env");
  return value;
}

function getSupportedIntegrations() {
  return [
    "dropin", "card", "ideal", "klarna", "directEbanking", "alipay",
    "boletobancario", "sepadirectdebit", "dotpay", "giropay", "ach",
    "paypal", "applepay", "klarna_paynow", "klarna_account",
  ];
}

module.exports = {
  getPort,
  getAdyenMerchantAccount,
  getAdyenApiKey,
  getAdyenClientKey,
  getAdyenHmacKey,
  getAdyenCheckoutApiVersion,
  getSupportedIntegrations,
};

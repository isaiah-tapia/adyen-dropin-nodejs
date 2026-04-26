// services/sessions.js — equivalent of sessions.py

const { createAdyenClient } = require("../adyenClient");
const { getAdyenMerchantAccount } = require("../config");

/**
 * Calls the Adyen /sessions endpoint.
 * @param {string} hostUrl  - e.g. "http://localhost:8080/"
 * @returns {Promise<object>} parsed Adyen response
 */
async function adyenSessions(hostUrl) {
  const checkout = createAdyenClient();

  const request = {
    blockedPaymentMethods: [],
    merchantAccount: getAdyenMerchantAccount(),
    shopperInteraction: "ContAuth",
    recurringProcessingModel: "CardOnFile",
    reference: "YOUR_ORDER_REFERENCE",
    amount: {
      currency: "USD",
      value: 10000,
    },
    shopperLocale: "en_US",
    countryCode: "US",
    telephoneNumber: "+46 840 839 298",
    shopperEmail: "youremail@email.com",
    shopperName: {
      firstName: "Testperson-se",
      gender: "UNKNOWN",
      lastName: "Approved",
    },
    shopperReference: "YOUR_SHOPPER_REFERENCE",
    billingAddress: {
      city: "Ankeborg",
      country: "US",
      houseNumberOrName: "1",
      postalCode: "12345",
      street: "Stargatan",
      stateOrProvince: "MN",
    },
    deliveryAddress: {
      city: "Ankeborg",
      country: "US",
      houseNumberOrName: "1",
      postalCode: "12345",
      street: "Stargatan",
      stateOrProvince: "MN",
    },
    dateOfBirth: "1996-09-04",
    socialSecurityNumber: "0108",
    returnUrl: `${hostUrl}handleShopperRedirect?shopperOrder=myRef`,
    lineItems: [
      {
        quantity: "1",
        description: "Shoes",
        id: "Item #1",
        amountIncludingTax: "9000",
        productUrl: "URL_TO_PURCHASED_ITEM",
        imageUrl: "URL_TO_PICTURE_OF_PURCHASED_ITEM",
      },
      {
        quantity: "2",
        description: "Socks",
        id: "Item #2",
        amountIncludingTax: "1000",
        productUrl: "URL_TO_PURCHASED_ITEM",
        imageUrl: "URL_TO_PICTURE_OF_PURCHASED_ITEM",
      },
    ],
  };

  console.log("/sessions request:\n", request);
  const result = await checkout.PaymentsApi.sessions(request);
  console.log("/sessions response:\n", result);
  return result;
}

module.exports = { adyenSessions };

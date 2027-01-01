---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 896d22e32b9ad173bf630cbcd0fcd997d43ba8799c1234b3c1865a4a27421daa
title: Afterpay Salesforce Commerce Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_erp_afterpay.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_afterpay.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48f914ccb8d5b9e16be87a19ce37f87d15941e54d3e5e1a3048549c3cc96fbcc
description: Integrate Afterpay with Salesforce Commerce to offer customers a flexible payment option. By integrating Afterpay, retailers can provide a buy now, pay later option. This payment flexibility can lead to increased sales and customer satisfaction. Review the architecture and integration steps to enable Afterpay within Point of Sale.
products:
  - Commerce
release: "264"
---
# Afterpay Salesforce Commerce Integration

Integrate Afterpay with Salesforce Commerce to offer customers a flexible payment option. By integrating Afterpay, retailers can provide a buy now, pay later option. This payment flexibility can lead to increased sales and customer satisfaction. Review the architecture and integration steps to enable Afterpay within Point of Sale.

## Architecture

Point of Sale integrates with these Afterpay APIs:

- [Get Configuration](https://developers.afterpay.com/afterpay-online/reference-link/get-configuration): This helps in determining whether the cart is eligible for Afterpay based on the order total.
- [Create Checkout](https://developers.afterpay.com/afterpay-online/reference-link/create-checkout): Gets the Afterpay token by sharing the cart details with Afterpay.
- [Capture Full Payment](https://developers.afterpay.com/afterpay-online/reference-link/capture-full-payment): This is required for immediate payment flow [Immediate Payment Flow.](https://developers.afterpay.com/afterpay-online/reference#immediate-payment-flow)
- [Auth](https://developers.afterpay.com/afterpay-online/reference-link/auth): This is required for [Deferred Payment Flow.](https://developers.afterpay.com/afterpay-online/reference#deferred-payment-flow)

## Sequence Diagram

![Sequence diagram shows the interaction between Point of Sale and Afterpay](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_erp_afterpay.png)

- Get the configuration from Afterpay which provides the min and max order total eligible for Afterpay. If the cart total falls in the range present user an option to pay with Afterpay.
- If the customer decides to pay with Afterpay make a create checkout call to Afterpay based on the customer cart. Get the Afterpay token.
- Send the Afterpay Token to App so that it can redirect the customer to the Afterpay application.
- Once the app gets a callback from Afterpay it makes a confirm Order call to Point of Sale and Point of Sale will create an Afterpay Payment Instrument in Salesforce Commerce using the POST Payment [/baskets/{basket\_id}/payment\_instruments](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/OCAPI/current/shop/Resources/Baskets.html#id-1036387805__id468168297) OCAPI.
- Submit the Order using the OCAPI : [/orders](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/OCAPI/current/shop/Resources/Orders.html#id1963720859__id650939338) This will create the order from the basket. This hook will have customizations to not make place orders and mark orders ready for export. It will be in a created state.
- Once the Order is created successfully Point of Sale will make either the Capture or Auth call to Afterpay.
- Based on the Afterpay Capture/Auth API call, send the response back to the Salesforce Commerce using PATCH [/orders/{order\_no}/payment\_instruments/{payment\_instrument\_id}](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/OCAPI/current/shop/Resources/Orders.html#id1963720859__id-742188022) OCAPI. If the transaction is approved - place the order, populate the custom attributes required for Afterpay, and mark the order ready for export. In case the Afterpay transaction was not approved but declined, the order will be marked as failed using the same OCAPI hook PATCH [/orders/{order\_no}/payment\_instruments/{payment\_instrument\_id}](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/OCAPI/current/shop/Resources/Orders.html#id1963720859__id-742188022).

## Customer Questionnaire

- Does the above flow match your website behavior?
- Afterpay Credentials:
    - Merchant ID and Secret Key.
    - Which Afterpay flow is used? Immediate vs Deferred?
- Salesforce Commerce details:
    - Afterpay Payment Instrument ID.
    - Afterpay custom attributes needed on the Order.
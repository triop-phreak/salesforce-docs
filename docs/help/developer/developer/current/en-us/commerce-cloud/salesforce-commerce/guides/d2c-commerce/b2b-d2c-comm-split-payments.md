---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63fac2d3148b1df003bda5b55d305f13598dc8aad86f5dc27f82d7c7e16d275b
title: Split Payments for Custom Checkout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-d2c-comm-split-payments.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-split-payments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd54abb72ab31097df668297753fd51e6b0e1fbb170c03c414ab29e1be7adde1
products:
  - B2B Commerce
---
# Split Payments for Custom Checkout

In API version 64.0 and later, customers can use multiple credit cards to pay for an order through Checkout APIs. This feature is available for authenticated and guest buyers in B2B Lightning Web Runtime (LWR) stores.

To use split credit card payments, your checkout implementation must meet these requirements.

- Your store uses [custom checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_custom_checkout.htm&) or is headless.
- The [Cart Calculate API](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/cart-calculate-api.html) is turned on.
- The [High Scale Orders](https://help.salesforce.com/s/articleView?id=commerce.comm_high_scale_order_enable.htm) feature is enabled.
- [Streamlined place order](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-streamlined-place-order.html) is enabled.

Additionally, the checkout itself must meet these requirements.

- The payment is split among multiple credit cards. No other payment types are supported.
- The cart includes only nonsubscription products.
- The payment uses standard fields, not custom ones.

## Salesforce Payments Split Payment Flow

If your store uses Salesforce Payments, follow the [streamlined place order](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-streamlined-place-order.html) call sequence. In the request payload for the Prepare Payments API, include multiple payment intents for the split payment. You can specify up to 5 split payment intents. The split payment intents, which must have payment method types set to credit card, are associated with a single payment group.

## Server-Side Split Payment Flow

For server-side split payment processing, implement these calls from an active checkout session.

1. **Tokenize the payment method.** Make a POST request to the [Commerce Webstore Payments Token](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_token.htm) resource, ensuring that you capture the credit card information in the `card​PaymentM​ethod` property.
2. **Authorize the payment method.** Make a POST request to the [Commerce Webstore Checkout Payments](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_payments.htm) resource with a `requestType` of `Auth`. Specify the payment token from the previous call. In the `paymentAmount` field, specify a value that’s less than the total amount for the cart.
3. **Repeat steps 1 and 2.** Tokenize and authorize additional payment methods until the sum of payment amounts equals the cart’s grand total amount, including tax and shipping. For example, if a cart has a grand total amount of $100, you can set up split payments of $75 and \$25 on separate payment methods. Each payment authorization is aggregated under the same payment group on the cart.
4. **Create the order.** Make a POST request to [Commerce Webstore Checkout Orders](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_place_order.htm). With streamlined place order enabled, validations check that the payment amount covers the full cart amount. If not, order submission is blocked. However, an order can still go through if the payment amount is greater than the cart amount. Allowing overpayment, which a merchandiser can reconcile afterward, prevents the scenario of an orphaned payment with no order.

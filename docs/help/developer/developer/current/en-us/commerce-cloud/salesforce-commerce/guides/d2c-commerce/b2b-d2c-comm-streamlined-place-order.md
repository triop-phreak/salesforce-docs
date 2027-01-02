---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa212e157c445663b22ac1204cf2e85c9880df4cfb1eacd09cf7414fbeab0354
title: Streamlined Place Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-d2c-comm-streamlined-place-order.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-streamlined-place-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 585771441f6797242b2e7bc2e4bfb441b4cc8720b2c9ee501f2710f5a8108099
products:
  - B2B Commerce
---
# Streamlined Place Order

The streamlined place order feature improves checkout performance and scale, and prevents orphaned payments. This enhanced design consolidates order placement API calls, processes payments asynchronously, and provides greater flexibility for modular customization. Streamlined place order is enabled by default in B2B Lightning Web Runtime (LWR) stores created in Summer ’25 and later releases.

## Streamlined Place Order Design

Streamlined place order triggers when a customer clicks the Place Order button from checkout. Then, the system prepares the order and payment before capturing a payment and creating the order asynchronously. If an error occurs during asynchronous order or payment processing, the Commerce admin receives a process exception to resolve.

![Streamlined place order flow chart showing sequence of prepare order, prepare payments, submit order, and asynchronous processing.](https://developer.salesforce.com/media/d2c-commerce/streamlined_place_order_flow.png)

1. **Prepare Order**—First, calls to the Prepare Order API reserve the order’s required inventory and, if applicable, redeem any coupons. To confirm that the cart can be converted into an order, this step includes cart validations. For example, validations check that a cart delivery group exists and that the checkout session hasn’t expired.

**note:** The default checkout TTL for B2B stores is 48 hours. If a checkout expires, the checkout status is set to Canceled and the cart status is reverted to Active.

2. **Prepare Payment**—Next, calls to the Payment APIs get the order ready for payment collection. Based on the input information, the system creates the necessary [payment group](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgroup.htm) object and calls the [Commerce Payment Gateway](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-payment-gateway-processing.htm). If streamlined place order is successful up to this point, the customer sees a pending transaction on their account. However, the payment isn’t captured yet.

**note:** The system doesn’t create a [payment gateway log](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgatewaylog.htm) by default.

3. **Asynchronous Processing**—After a payment is prepared, asynchronous payment processing begins. Calls to the Commerce Payment Gateway from the previous step create and confirm the [payment intent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentintent.htm) object. Asynchronous processing also performs the payment capture, transferring funds from the customer to your store, and creates the order and order summary.

If an issue arises during this step, the store generates a process exception. For more information, see [Resolving Asynchronous Order Failures in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_async_processing_overview.htm).
**note:** The pending closed checkout TTL setting determines how long a store waits for payment confirmation from the payment gateway. If the payment confirmation doesn’t arrive in time, a process exception occurs. If payment confirmation arrives after the pending closed checkout TTL has expired, the order and order summary are still created, unless the Commerce admin changed the WebCart status to Closed while resolving the process exception. You can set the pending closed checkout TTL in minutes by using the `Checkout.pendingClosedCheckoutTTL` configuration.

4. **Submit Order**—The system once again validates the inventory and coupons, confirms that the payment amount covers the full cart amount, and attaches the payment group to the cart. If the cart isn’t paid in full, the system returns a checkout service exception. If the checks pass, the payment group is attached to the cart.

   The system updates the cart status to Pending Closed and the customer is sent to the order confirmation page. Because payment processing is asynchronous, the payment method isn’t displayed on the confirmation page.

## API Overview

Streamlined place order introduces new and updated APIs for order orchestration.
New APIs:

- To prepare an order, make a POST request to the Commerce Webstore Checkout Order Actions API with the action set to prepare.
- To submit an order, make a POST request to the Commerce Webstore Checkout Order Actions API with the action set to submit.
- To prepare a payment, make a POST request to the Prepare Payment API.
  Updated APIs:
- If you use a custom payment integration and make a PostAuth request to [Commerce Webstore Checkout Payments](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_payments.htm) while streamlined place order is enabled, no payment gateway calls or credit card storage (CCS) entities are created. The call returns a successful 200 response code without performing any additional actions.

## State Management

This table describes the state of relevant objects at the end of each stage in the streamlined place order flow.

| Object                     | Prepare Order                                                    | Prepare Payment | Process Payment (Asynchronous) | Submit Order  |
| -------------------------- | ---------------------------------------------------------------- | --------------- | ------------------------------ | ------------- |
| **WebCart**                | Checkout                                                         | Checkout        | Closed                         | PendingClosed |
| **InventoryReservation**   | Reserved if inventory is available. Not reserved if unavailable. | Reserved        | Reserved                       | Reserved      |
| **Coupon** (if applicable) | Redeemed                                                         | Redeemed        | Redeemed                       | Redeemed      |
| **Order**                  | Not created                                                      | Not created     | Active                         | Not created   |
| **OrderSummary**           | Not Created                                                      | Not created     | Created                        | Not created   |

## Implementation Best Practices

If you develop customizations on top of the simplified order processing flow, keep these recommendations in mind.

### Sequence of API Calls

To reduce the likelihood of reversed payments, make sure that your store follows the intended sequence of API calls: Prepare Order, Prepare Payment, and Submit Order. This order also applies to headless implementations.

### Salesforce Payments

If your store uses Salesforce Payments, the native payment service, note that customizations must be implemented differently when using streamlined place order. For example, in stores created prior to Summer ’25, the legacy order processing flow supported direct calls to the [create payment intent API](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-payments-ref). Instead, for streamlined place order, use the Prepare Payment API to create payment intents.

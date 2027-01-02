---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6d0dbd90d9c6c2e8ea75b4c5911556f7cab0f30ef8e5595732fe88ea6191fca
title: Salesforce Commerce Checkout API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-d2c-comm-checkout-apis.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-checkout-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b8b9f88a764439e11df1dd74ad86ffd4dab5085cc74ea3b3f98f5a828394a93
products:
  - B2B Commerce
---
# Salesforce Commerce Checkout API

Use the Commerce Checkout APIs to streamline the commerce store checkout process, providing customers with a convenient and secure shopping experience while enabling merchants to efficiently manage orders and payments. Add checkout functionality to your B2B or B2C store. Set up payment, shipping, and tax calculation services.

The initial step in the Commerce Store Checkout process is to start checkout for users. This involves gathering information such as cart items, customer details, shipping information, and payment preferences.

When initiating a Checkout API update request, typically prompted by users adding or modifying shipping addresses during checkout, the process extends to integrations like shipping and tax services. For registered users, saved information, including shipping addresses and saved payment methods can be returned at the start of checkout. Additionally, if a shipping address is saved, shipping methods and taxes are calculated at the beginning of the checkout process. Shipping integrations are engaged to retrieve delivery methods and rates, sourced either from third-party services or Salesforce's native shipping solutions. Similarly, tax calculations are executed to ensure accurate rates depending on the shipping location. These updates are subsequently displayed in the checkout interface, presenting users with delivery options, shipping rates, and relevant taxes. You can either use a third-party tax service or Salesforce's native tax via Stripe Tax.

When users proceed to payment for a Commerce store checkout, the Checkout Payments API is triggered. This API manages payment methods, either configured by merchants or utilizing Salesforce's native payments with Stripe as the gateway. It guarantees secure payment transactions for finalized orders, presenting customers with a range of payment options supported by the commerce platform.

Tokenization of Payment for a Commerce Store Checkout involves encrypting and storing payment information to enhance transaction security. For the purpose of user authorization and transaction processing, this procedure enables the token handshake and makes it easier to communicate with other Salesforce Payment APIs.

Finally, users can place an order for a Commerce Store checkout. In this step, the order is validated, payment is processed, and an order summary is generated for both the user and the merchant. Users choose a payment method to complete their purchase, and this API validates the cart, converting it into an order and generating an order summary.

## Use Case

Let's consider a basic scenario for building the Commerce checkout management flow using Checkout APIs. This example covers just a few Checkout APIs and doesn't include the entire APIs functionality.

![Diagram of the checkout APIs workflow for B2B and D2C Commerce](https://developer.salesforce.com/media/d2c-commerce/checkout_apis_workflow.png '{"class": "image-lg", "title": "Checkout Workflow"}')

In a typical shopping journey, users add products to their cart from the Product Listing Page (PLP) or the Product Details Page (PDP). They review their cart items using a GET call on the [Cart Item API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_cart_items.htm).

Once they're ready, they start the checkout process with a POST request to the [Webstore Checkouts API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_start_checkout.htm), receiving user information like contact details, shipping address, and delivery options.

For any updates to contact or shipping details, users can send a PATCH request to the [Webstore Checkout API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts.htm). Subsequently, the Checkout API triggers integrations for shipping and taxes, providing rates and delivery options.

After selecting a delivery method and reviewing charges, users can proceed to payment by making a POST request to the [Webstore Checkout Payments API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_payments.htm). This API triggers Salesforce's native payments with Stripe as the payment gateway. Then, make a POST request to the [Webstore Payments Token API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_token.htm) for authorization and enhanced security by encrypting payment details.

Finally, users place their order by making a POST request to the [Webstore Checkout Orders API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_place_order.htm), which validates user info, processes payments, and creates order summaries for both users and merchants.

**note:** The checkout API used depends on your webstore configuration. Webstores that don't use the Streamlined Place Order feature use the Webstore Checkout Orders API. Webstores that use the Streamlined Place Order feature use the [Commerce Webstore Checkout, Place Order Action](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_place_order_v2.htm) API instead.

## Resources

Here’s a list of Commerce Checkout resources:

| Resource                                                                                                                                                                                                                          | Supported HTTP Methods | Description                                                                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------- |
| [`/commerce/webstores/{webstoreId}/​checkouts`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_start_checkout.htm)                                    | POST, PUT              | Start a checkout process for a Commerce store. We recommend using PUT over POST to initiate the checkout. |
| [`/commerce/webstores/{webstoreId}/​checkouts/{activeOrCheckoutId}`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts.htm)                              | GET, DELETE, PATCH     | Get, delete, or update a Commerce store checkout.                                                         |
| [`/commerce/webstores/{webstoreId}/​checkouts/{activeOrCheckoutId}/payments`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_payments.htm)            | POST                   | Payment for a Commerce store checkout.                                                                    |
| [`/commerce/webstores/{webstoreId}/​payments/token`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_token.htm)                                                  | POST                   | Tokenize a payment for a Commerce store checkout.                                                         |
| [`/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId}/orders`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_place_order.htm)            | POST                   | Place an order for a Commerce store checkout.                                                             |
| [`/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId}/orders/actions`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_place_order_v2.htm) | POST                   | Enhanced version of the Place Order Actions API for the Commerce store checkout process.                  |
| [`/commerce/webstores/webstoreId/​checkouts/activeOrCheckoutId/coupons`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_coupons.htm)                            | POST                   | Apply a coupon code to a checkout.                                                                        |
| [`/commerce/webstores/webstoreId/​checkouts/activeOrCheckoutId/coupons/cartCouponId`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_coupon_delete.htm)         | DELETE                 | Delete a coupon from a checkout.                                                                          |

**See Also**

- [_Salesforce B2B Commerce Developer Guide_: B2B Commerce Checkout Process with Commerce APIs](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-get-started.md)
- [_Salesforce B2B Commerce Developer Guide_: Cart and Checkout Features](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-cart-checkout.html)
- [_Salesforce B2B Commerce_: Commerce Checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_container.htm)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c07cb2ce888dd4cffd519b32b6a8749b61f9430f8315eea1fed8d288a6bbd1b0
title: Integrate Express Checkout with the B2C Shopper Agent on PWA Kit Storefronts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/express-checkout.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/express-checkout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 999a6368a5523997d3e248af06d06e58e8cdd0fbc2a78c6cddb46e30a137df01
products:
  - B2C Commerce
---
# Integrate Express Checkout with the B2C Shopper Agent on PWA Kit Storefronts

Implement a React express checkout payment provider so that express checkout payment methods, such as Apple Pay and Google Pay, appear in the B2C Shopper Agent chat on your PWA Kit storefront.

PWA Kit supplies a payment-neutral framework, including the `/Payments-Express` and `/Payments-ExpressProduct` routes, a shared iframe shell, parent-origin validation, and iframe sizing.

## Prerequisites

- Install and deploy the Agentforce Commerce Client. See [Install the Agentforce Commerce Client on PWA Kit](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/install-on-pwa-kit.html).
- Set up the Agentforce Commerce Client. See [Agentforce Commerce Client for Messaging](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_commerce_client_container.htm&type=5).
- Use PWA Kit version 3.22 or later. If you use an earlier version, upgrade it. See [Upgrade to v3](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/upgrade-to-v3.html).

## Steps

1. In `packages/template-retail-react-app/config/default.js`, or in the COMMERCE_AGENT_SETTINGS environment variable in Managed Runtime, add or update these settings, separating each setting with a comma.

   a. `cc_cdnVersion`: Set to 1.48.5 or later.

   b. `cc_expressCheckoutEnabled`: Set to `true`.

   c. `cc_routingAttributes`: To let the Shopper Agent add products to the cart and open product details, set `isCartMgmtSupported` to `"true"`.

   ```
   // config/default.js
   app: {
       // …existing config
       commerceAgent: {
           // …existing commerceAgent settings
           enabled: 'true',
           provider: 'commerce-client',
           scrt2Url: 'https://<your-org>.my.salesforce-scrt.com',
           salesforceOrgId: '00Dxx0000000000000',
           cc_esDeveloperName: 'Your_Messaging_Channel',
           cc_cdnVersion: '1.48.5',
           cc_expressCheckoutEnabled: 'true'
     cc_routingAttributes: {isCartMgmtSupported: 'true'}
       }
   }
   ```

   **note:** If you set the values in the `COMMERCE_AGENT_SETTINGS` environment variable in Managed Runtime, the variable replaces the entire commerceAgent object in `config/default.js`. Include every setting that your storefront uses in the variable. Otherwise, the settings you omit are lost.

2. Create your provider component.
   For example, `app/components/shopper-agent/express-payment/providers/merchant-express-payment-provider.jsx`. The component receives `{context, lifecycle}` as props.
3. Read the checkout details from `context`.
   | Field | Available on | Value |
   | :----------------------- | :--------------- | :------------------------------------------------------------ |
   | `providerApiVersion` | Cart and product | 1 |
   | `mode` | Cart and product | `'shopper-agent'` |
   | `surface` | Cart and product | `'cart'` or `'product'` |
   | `siteId`, `locale`, `currency` | Cart and product | The storefront values |
   | `basket` | Cart | `{id, status}`, where status is loading, ready, empty, or error |
   | `productId`, `quantity` | Product | The current product values |

4. To communicate from your provider to the Shopper Agent, use these methods.
   | Callback | Arguments | When to send |
   | :---- | :---- | :---- |
   | available() | None | The express checkout payment methods are ready. |
   | unavailable() | None | The express checkout payment methods can't be shown. |
   | success({orderId}) | orderId is required and can be up to 128 characters. | The order is placed. Send the order ID so the Shopper Agent displays an order confirmation. |
   | failure({shopperMessage}) | shopperMessage can be up to 200 characters. | The payment failed. Send an error message that contains three lines or fewer. |
   | cancel({shopperMessage}) | shopperMessage can be up to 200 characters. | The shopper canceled the payment. Send a cancel message. |

   For example:

   ```
     lifecycle.success({ orderId: order.orderNo })
   lifecycle.failure({ shopperMessage: '...' })
   lifecycle.cancel({ shopperMessage: 'Payment was canceled.' })
   ```

5. Export your provider from the entry point. In `app/components/shopper-agent/express-payment/provider.jsx`, replace the existing export with:

   ```
   export {default} from './providers/merchant-express-payment-provider'
   ```

6. If your provider uses Apple Pay, register your domain with the wallet provider.
7. In AgentScript, set the `expressPaymentUrlDefault` variable to the express checkout payment URL. Use a relative URL where possible. If you use an absolute URL, the host must be trusted.
8. In AgentScript, in the order confirmation subagent:

   a. For `parameters/template`, make sure `allowed_components` contains the `["order_confirmation"]`.
   ![AgentScript contains allowed_components](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/express-checkout-allowed-cmp.png '{"class": "image-lg"}')

   b. For reasoning/actions/GetB2COrderConfirmationDetails, map the `userLocale = @variables.userLocale` variable.
   ![Map the user locale variable in AgentScript](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/express-checkout-user-locale.png '{"class": "image-lg"}')

9. To verify, open the Shopper Agent on your storefront, add an item to the cart, and test these cases.

   a. The express checkout payment methods appear on the cart and on a product.

   b. A payment succeeds, and the Shopper Agent shows the order confirmation.

   c. A payment fails, and the Shopper Agent shows an error message.

   d. A shopper cancels, and the Shopper Agent shows a cancellation message.

## See Also

- [Express Checkout Purchases with the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout.htm)

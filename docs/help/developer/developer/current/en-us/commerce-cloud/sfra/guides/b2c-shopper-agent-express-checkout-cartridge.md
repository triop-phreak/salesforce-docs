---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 894f87c39e4a8515296ec3ff38a23ac8a540b6ed925357f6cbe8f1f143c759a7
title: Build a Cartridge to Integrate Express Checkout with the B2C Shopper Agent on SFRA Storefronts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfra/guides/b2c-shopper-agent-express-checkout-cartridge.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-shopper-agent-express-checkout-cartridge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 397b3f0c4665aac93b840d632ae8eb52cb6f11bb638d2df1d2ef3d07d4269b8f
products:
  - B2C Commerce
---
# Build a Cartridge to Integrate Express Checkout with the B2C Shopper Agent on SFRA Storefronts

Connect a third-party payment provider to express checkout in the B2C Shopper Agent on SFRA storefronts by creating a cartridge.

## Prerequisites

- Make sure you installed the plugin_commerce_client cartridge. See [Install the Agentforce Commerce Client on SFRA](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/install-on-sfra.html).
- Set up the Shopper Agent. See [Shopper Agent Setup Overview](https://help.salesforce.com/s/articleView?language=en_US&id=cc.b2c_shopper_agent_setup_intro.htm) and [Shopper Agent Setup for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_sfra_cartridge_container.htm).
- Set up express checkout payment methods for your storefront.

## Context

The B2C Shopper Agent creates an iframe that points to a route in your cartridge. Your cartridge displays the provider's express checkout payment methods in the iframe and reports the payment result to the Shopper Agent.

## Steps

1. Create a cartridge for your payment provider. 
   For example, your_cartridge. See [Cartridges](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-cartridges.html). 

2. Add your cartridge to the cartridge path ahead of `plugin_commerce_client`. 
   For example, `<your_cartridge>:plugin_commerce_client:app_storefront_base:modules`.

3. In `plugin_commerce_client`, extend the base routes from `Payments.js`. Use `server.extend` to add a route and `server.replace` to override it. 

4. Implement both routes.

   a. `Payments-Express` displays the express checkout payment methods on the cart.
    
   b. `Payments-ExpressProduct` displays the express checkout payment methods on a product. 

5. If your provider uses Apple Pay, register your domain with the wallet provider.

6. In AgentScript, set the `expressPaymentUrlDefault` variable to the express checkout payment URL. Use a relative URL where possible. If you use an absolute URL, the host must be trusted.

7. In AgentScript, in the order confirmation subagent:

   a. For `parameters/template`, make sure `allowed_components` contains the `["order_confirmation"]`.
   ![AgentScript contains allowed_components](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/express-checkout-allowed-cmp.png '{"class": "image-lg"}')

   b. For reasoning/actions/GetB2COrderConfirmationDetails, map the `userLocale = @variables.userLocale` variable.
   ![Map the user locale variable in AgentScript](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/express-checkout-user-locale.png '{"class": "image-lg"}')

8. To communicate from your cartridge to the Shopper Agent, invoke the `window.parent.postMessage` method.
   The Shopper Agent and the express checkout iframe communicate through the browser’s postMessage API. The iframe sends the Shopper Agent payment events in the form `{ type, payload }`. The type identifies what happened and the payload contains details, such as the order ID or the message to display. 

   ```window.parent.postMessage({ type: type, payload: payload})```

   | Type | Payload | When to send |
   | :---- | :---- | :---- |
   | express.payment.available | {height}| The express checkout payment methods are ready. The Shopper Agent clamps the height to 44 to 400 pixels. |
   | express.payment.unavailable | None | The express checkout payment methods can't be shown. |
   | express.payment.success | {orderId} | The order is placed. Send the order ID so the Shopper Agent displays an order confirmation. |
   | express.payment.failure | {error} | The payment failed. Send an error message that contains three lines or fewer.  |
   | express.payment.cancel | {cancel} | The shopper canceled the payment. Send a cancel message. |

9. Deploy the cartridge to your B2C Commerce instance. Then, add the cartridge to the site’s cartridge path. See [Code Deployment](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-code-deployment.html) and [Cartridges](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-cartridges.html).

10. In Business Manager, click App Launcher, and select **Merchant Tools** > **Site** > **Site Preferences** > **Site Custom Preferences**.

     a. Click **CommerceClient**. 

     b. In the Commerce Client Configuration (JSON) field, keep your existing `cc_scrt2Url`, `cc_orgId`, and `cc_esDeveloperName` settings. Then add or update these settings, separating each setting with a comma.

        i. `cc_cdnVersion`: Set to `1.48.5` or later. 

        ii. `cc_expressCheckoutEnabled`: Set to `true`.

        iii. `cc_routingAttributes`: To let the Shopper Agent add products to the cart and open product details, set `isCartMgmtSupported` to `"true"`.

  ![Configure the Commerce Client](../../../media/b2c-commerce/b2c_express_checkout.png '{"class": "image-lg"}')
      c. Save your changes.

11. To verify, open the Shopper Agent on your storefront, add an item to the cart, and test these cases.

    a. The express checkout payment methods appear on the cart and on a product.

    b. A payment succeeds, and the Shopper Agent shows the order confirmation.

    c. A payment fails, and the Shopper Agent shows an error message.

    d. A shopper cancels, and the Shopper Agent shows a cancellation message.

## See Also

- [Express Checkout Purchases with the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout.htm)
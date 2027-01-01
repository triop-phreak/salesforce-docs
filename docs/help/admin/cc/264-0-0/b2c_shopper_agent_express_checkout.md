---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ff8ad75f0f400050097745822b528084bbb0cd29a3957b56679639ce50f203e
title: Express Checkout Purchases with the B2C Shopper Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_express_checkout.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 296d535cffcf3d8651f9f06b553f3f7c74f3ba73705b404eedaba0e405ab939a
description: Let shoppers complete a purchase with express checkout payment methods, such as Apple Pay and Google Pay, directly in the B2C Shopper Agent chat. Shoppers select a payment method, confirm the payment in their wallet, and see the order confirmation in the conversation.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Express Checkout Purchases with the B2C Shopper Agent

Let shoppers complete a purchase with express checkout payment methods, such as Apple Pay and Google Pay, directly in the B2C Shopper Agent chat. Shoppers select a payment method, confirm the payment in their wallet, and see the order confirmation in the conversation.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Your payment provider, not the Shopper Agent, processes the payment. The order is placed only after the payment is verified.

As shoppers check out, the Shopper Agent shows these options and responses in the chat.

- **Payment methods**: The Shopper Agent shows the express checkout payment methods that you configured for your payment provider, such as Apple Pay and Google Pay.
- **Order confirmation**: After your payment provider verifies the payment and B2C Commerce places the order, the Shopper Agent shows the order confirmation.
- **Failed payments**: If a payment fails, the Shopper Agent shows a message so the shopper can try again or choose another method.
- **Canceled payments**: If a shopper closes their wallet, the Shopper Agent shows a message stating that the payment was canceled. No order is placed.

How you enable express checkout depends on your storefront architecture.

- **SFRA storefronts with Salesforce Payments**: To turn on express checkout, update the Agentforce Commerce Client configuration in Business Manager. Salesforce Payments supplies the express checkout payment experience and verifies payments. See [Enable Express Checkout with Salesforce Payments in the B2C Shopper Agent on SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout_sfra.htm&release=264.0.0&type=5 "Enable express checkout with Salesforce Payments so that the Shopper Agent shows express checkout payment methods, such as Apple Pay and Google Pay, directly in the chat. Salesforce Payments is the default payment provider for Storefront Reference Architecture (SFRA) storefronts.").
- **SFRA storefronts with another payment provider**: Update or build a payment cartridge that supplies the express checkout payment experience and verifies payments. See [Build a Cartridge to Integrate Express Checkout with the B2C Shopper Agent on SFRA Storefronts](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-shopper-agent-express-checkout-cartridge.html).
- **PWA Kit storefronts**: Implement a React express checkout payment provider that supplies the express checkout payment experience and verifies payments. See [Integrate Express Checkout with the B2C Shopper Agent in PWA Kit Storefronts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/express-checkout.html).
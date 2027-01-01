---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14d1a41bf2787fd97f9ebb1ddf7d1dad0e1c3948cc65f28a7a8db1d79c4cd975
title: Enable Express Checkout with Salesforce Payments in the B2C Shopper Agent on SFRA Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_shopper_agent_express_checkout_sfp_sfra.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_agent_express_checkout_sfp_sfra.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c52514350dae579e5eab3b1603b207da6b53e467a34040fd9ce516543818f23
description: Salesforce Payments is now the default payment provider for Storefront Reference Architecture (SFRA) storefronts. Enable express checkout with Salesforce Payments so that the B2C Shopper Agent can offer express checkout payment methods, such as Apple Pay and Google Pay, directly in the chat. Shoppers can move from a product question to a completed purchase in fewer steps. When a payment is verified and an order is placed, the Shopper Agent provides an order confirmation in the chat. If a payment fails or is canceled, the agent shows a message that prompts shoppers to try again or choose another method.
products:
  - Cross Cloud
release: "264"
---
# Enable Express Checkout with Salesforce Payments in the B2C Shopper Agent on SFRA Storefronts

Salesforce Payments is now the default payment provider for Storefront Reference Architecture (SFRA) storefronts. Enable express checkout with Salesforce Payments so that the B2C Shopper Agent can offer express checkout payment methods, such as Apple Pay and Google Pay, directly in the chat. Shoppers can move from a product question to a completed purchase in fewer steps. When a payment is verified and an order is placed, the Shopper Agent provides an order confirmation in the chat. If a payment fails or is canceled, the agent shows a message that prompts shoppers to try again or choose another method.

**Where:** This change applies to the B2C Shopper Agent in SFRA storefronts for B2C Commerce.

**When:** This feature is available starting in November 2026.

**How:** In Business Manager, click App Launcher, and then select **Merchant Tools** | **Site** | **Site Preferences** | **Site Custom Preferences**. Click **CommerceClient**. In the Commerce Client Configuration (JSON) field, set:

- `cc_cdnVersion` to `1.48.5` or later.
- `cc_expressCheckoutEnabled` to `true`.
- `cc_routingAttributes:isCartMgmtSupported` to `"true"`.

![Configure the Commerce Client in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_b2c_express_checkout.png)

#### See Also

- [_Salesforce Help_: Express Checkout Purchases with the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout.htm&language=en_US)
- [_Salesforce Help_: Enable Express Checkout with Salesforce Payments in the B2C Shopper Agent on SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout_sfra.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fd0172fcccc556f7ccf4bcd02d587d77d91bf29d27b880d328ed81edfb73e8c
title: Enable Express Checkout with Salesforce Payments in the B2C Shopper Agent on SFRA Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_express_checkout_sfra.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout_sfra.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66df0728705d768d00d7a0d71bfa623e0e638e762a0542a4d03dc3a5e63f60d9
description: Enable express checkout with Salesforce Payments so that the Shopper Agent shows express checkout payment methods, such as Apple Pay and Google Pay, directly in the chat. Salesforce Payments is the default payment provider for Storefront Reference Architecture (SFRA) storefronts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable Express Checkout with Salesforce Payments in the B2C Shopper Agent on SFRA Storefronts

Enable express checkout with Salesforce Payments so that the Shopper Agent shows express checkout payment methods, such as Apple Pay and Google Pay, directly in the chat. Salesforce Payments is the default payment provider for Storefront Reference Architecture (SFRA) storefronts.

- Install and deploy the `plugin_commerce_client` cartridge version `1.6.0` or later. See [Install the Agentforce Commerce Client on SFRA](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/install-on-sfra.html).
- Set up the Agentforce Commerce Client. See [Agentforce Commerce Client for Messaging](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_commerce_client_container.htm&release=264.0.0&type=5 "The Agentforce Commerce Client is the storefront app that shoppers use to chat with the Shopper Agent. Install the Commerce Client for your B2C Commerce storefront.").
- Enable and set up Salesforce Payments for express checkout. See [Set Up Salesforce Payments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_up_salesforce_payments.htm&release=264.0.0&type=5 "Salesforce Payments is a native checkout solution that supports Adyen, Stripe, and PayPal payment gateways and multiple payment methods. Salesforce Payments is available in Storefront Reference Architecture (SFRA), Composable Storefront, Storefront Next, and SiteGenesis.").

![Use express checkout in the B2C Shopper Agent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_agent_express_checkout.png)

1. If your cartridge is earlier than version `1.6.0`, download the latest release from [GitHub](https://github.com/SalesforceCommerceCloud/plugin_commerce_client/releases) and upload it to your instance.
    
    If Salesforce Payments is enabled for Shopper Agent, the cartridge path includes `plugin_salesforcepayments`. For example, `plugin_commerce_client:plugin_salesforcepayments:app_storefront_base`.
2. Deploy a new Shopper Agent and configure AgentScript.
    1. Create a new version of your agent.
        
        See [Create a New Version of an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&type=5&language=en_US).
    2. In the new agent version, declare the `commerce_agent_context` external string variable, and add it to AgentScript.
    3. Publish and activate the new agent version.
3. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Site Preferences** | **Site Custom Preferences**.
    1. Click **CommerceClient**.
    2. In the Commerce Client Configuration (JSON) field, keep your existing `cc_scrt2Url`, `cc_orgId`, and `cc_esDeveloperName` settings. Then add or update these settings, separating each setting with a comma.
        
        - `cc_cdnVersion`: Set to `1.48.5` or later. If you leave this setting empty, the Agentforce Commerce Client uses the cartridge’s default version.
        - `cc_expressCheckoutEnabled`: Set to `true`.
        - `cc_routingAttributes`: To let the Shopper Agent add products to the cart and open product details, set `isCartMgmtSupported` to `"true"`.
        
        ![Configure the Commerce Client in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_agent_express_checkout_commerce_client_config.png)
    3. Save your changes.
4. To verify the configuration, open the Shopper Agent on your storefront, add an item to the cart, and test these cases.
    1. The express checkout payment methods appear.
    2. A payment succeeds, and the Shopper Agent shows the order confirmation.
    3. A payment fails, and the Shopper Agent shows an error message.
    4. A shopper cancels, and the Shopper Agent shows a cancellation message.

#### See Also

- [Express Checkout Purchases with the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout.htm&release=264.0.0&type=5 "Let shoppers complete a purchase with express checkout payment methods, such as Apple Pay and Google Pay, directly in the B2C Shopper Agent chat. Shoppers select a payment method, confirm the payment in their wallet, and see the order confirmation in the conversation.")
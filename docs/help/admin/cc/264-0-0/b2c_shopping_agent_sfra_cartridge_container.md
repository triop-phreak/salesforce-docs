---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf27bc6a2bd9c35b34d9cf752497ceef96946c8518069dcc2b89728037fcb245
title: SFRA Configuration for the B2C Shopper Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopping_agent_sfra_cartridge_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_sfra_cartridge_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa5ab61fb78746c8a5bc73842ac9a897da854f0452f084988e9de38618993b7c
description: After you create a B2C Shopper Agent and install the Agentforce Commerce Client, complete the additional configuration necessary for the agent to work with an SFRA storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# SFRA Configuration for the B2C Shopper Agent

After you create a B2C Shopper Agent and install the Agentforce Commerce Client, complete the additional configuration necessary for the agent to work with an SFRA storefront.

- **[Create a SLAS Secret Key for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_sfra_store_slas_secret_key.htm&release=264.0.0&type=5)**  
    SLAS is Salesforce B2C Commerce’s identity and token service for access to headless B2C Commerce APIs. For SFRA stores, create an external credential to store the shared secret key that SLAS uses to decrypt tokens sent from B2C Commerce.
- **[Import Shopper Agent Custom Metadata for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_import_custom_metadata_sfra.htm&release=264.0.0&type=5)**  
    For SFRA storefronts on B2C Commerce, site-specific product attributes require specific import and export handling. For best results, import this data manually.
- **[Express Checkout Purchases with the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout.htm&release=264.0.0&type=5)**  
    Let shoppers complete a purchase with express checkout payment methods, such as Apple Pay and Google Pay, directly in the B2C Shopper Agent chat. Shoppers select a payment method, confirm the payment in their wallet, and see the order confirmation in the conversation.
- **[Enable Express Checkout with Salesforce Payments in the B2C Shopper Agent on SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_express_checkout_sfra.htm&release=264.0.0&type=5)**  
    Enable express checkout with Salesforce Payments so that the Shopper Agent shows express checkout payment methods, such as Apple Pay and Google Pay, directly in the chat. Salesforce Payments is the default payment provider for Storefront Reference Architecture (SFRA) storefronts.
- **[Context Awareness in the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_context_awareness.htm&release=264.0.0&type=5)**  
    The B2C Shopper Agent uses context awareness to answer follow-up questions for the page that a shopper is viewing. For example, when a shopper views a product and asks, “What can you tell me about this product?”, the agent knows which product the shopper is referring to.
- **[Enable Context Awareness in the B2C Shopper Agent for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_enable_context_awareness.htm&release=264.0.0&type=5)**  
    Enable context awareness in your Storefront Reference Architecture (SFRA) storefront so that the B2C Shopper Agent can use the product detail page or search results page to provide faster, more relevant answers.
- **[Collect B2C Commerce Shopper Agent Analytics for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_analytics.htm&release=264.0.0&type=5)**  
    Track the revenue and orders attributed to your B2C Shopper Agent on your Storefront Reference Architecture (SFRA) storefront. Compare metrics with and without Shopper Agent involvement on the Home, Sales, Products, and Promotions pages. These metrics help you estimate the agent’s return on investment.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90ddf7d1e561697c9b8288208e2739f64aa208910b03fba86e4320f3cfeb94fc
title: Shopper Agent for B2C Commerce Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_shopper_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5db10ddffbc9a0c0c6aefd6154213c9edc5aa6e6324c4f2861299b4d0f9dbd98
description: The Shopper Agent for B2C Storefronts, powered by Agentforce, guides shoppers through their product discovery and purchasing journey. Shoppers can “chat” with the Agent and receive assistance with product search and recommendations, learn about promotions, get answers to frequently asked questions, and count on secure checkout.
products:
  - Cross Cloud
release: "264"
---
# Shopper Agent for B2C Commerce Storefronts

The Shopper Agent for B2C Storefronts, powered by Agentforce, guides shoppers through their product discovery and purchasing journey. Shoppers can “chat” with the Agent and receive assistance with product search and recommendations, learn about promotions, get answers to frequently asked questions, and count on secure checkout.

- **[Enable Express Checkout with Salesforce Payments in the B2C Shopper Agent on SFRA Storefronts](https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_agent_express_checkout_sfp_sfra.htm&release=264.0.0&type=5)**  
    Salesforce Payments is now the default payment provider for Storefront Reference Architecture (SFRA) storefronts. Enable express checkout with Salesforce Payments so that the B2C Shopper Agent can offer express checkout payment methods, such as Apple Pay and Google Pay, directly in the chat. Shoppers can move from a product question to a completed purchase in fewer steps. When a payment is verified and an order is placed, the Shopper Agent provides an order confirmation in the chat. If a payment fails or is canceled, the agent shows a message that prompts shoppers to try again or choose another method.
- **[Guide Shoppers with a Context-Aware Shopper Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_agent_context_awareness.htm&release=264.0.0&type=5)**  
    Give shoppers faster, more relevant answers by making the B2C Shopper Agent aware of the product or search results they're viewing. Keep conversations focused on what shoppers want so they can move from questions to purchase decisions with less effort.
- **[Enable Express Checkout with the B2C Shopper Agent on SFRA Storefronts](https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_agent_express_checkout.htm&release=264.0.0&type=5)**  
    Offer express checkout payment methods, such as Apple Pay and Google Pay, directly in the B2C Shopper Agent chat so that shoppers can move from a product question to a completed purchase in fewer steps. Connect your existing Storefront Reference Architecture (SFRA) express checkout implementation to the Shopper Agent, enabling it to show these payment methods. When a payment is verified and an order is placed, provide an order confirmation in the chat. If a payment fails or is canceled, include a message that prompts shoppers to try again or choose another method.
- **[Measure Shopper Agent Analytics with Agentforce Commerce Client](https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_agent_analytics.htm&release=264.0.0&type=5)**  
    Understand how much conversion and revenue your B2C Shopper Agent drives across your Storefront Reference Architecture (SFRA) storefront. Track agent-influenced orders, the conversion rate, and average order value (AOV) in one place. Compare agent-influenced performance against your site-wide baselines to see how much impact the agent drives. Analytics data comes from the Agentforce Commerce Client, now delivered by the plugin\_commerce\_client cartridge, which replaces the retired plugin\_shopper\_agent cartridge.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04274616cadcc75f0a8430762a02ebb20e357cc643350f62ad404b89ba1c04f7
title: Context Awareness in the B2C Shopper Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_context_awareness.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_context_awareness.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6957bab1eef5c5d60ef381e91d8b31ac5d4b467fb95971d84c63a847ddc729f
description: The B2C Shopper Agent uses context awareness to answer follow-up questions for the page that a shopper is viewing. For example, when a shopper views a product and asks, “What can you tell me about this product?”, the agent knows which product the shopper is referring to.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Context Awareness in the B2C Shopper Agent

The B2C Shopper Agent uses context awareness to answer follow-up questions for the page that a shopper is viewing. For example, when a shopper views a product and asks, “What can you tell me about this product?”, the agent knows which product the shopper is referring to.

Context applies only to the current page and the shopper’s current message. The agent doesn’t store context as long-term memory or carry it across sessions. This feature is supported for Storefront Reference Architecture (SFRA) storefronts.

Context awareness is available for SFRA product detail pages and search results pages.

- When a shopper is viewing a product detail page and asks a question in the Shopper Agent chat, the agent receives the product ID as context. The agent uses the ID to look up product details from your Commerce data and interpret questions, such as “What can you tell me about this product?”. The details the agent can share depend on your product data and the tools you enable for the agent.
- When a shopper is viewing a search results page and asks a question in the Shopper Agent chat, the agent receives the search term that the shopper entered as context. The agent also receives context about the search refinements that the shopper entered during their search, including the minimum and maximum price. The agent uses this context to interpret questions, such as “Are there cheaper options?”, and to search for products. If a shopper browses to a category page instead of entering a search term, the agent doesn't receive context about what they’re looking for.

A first message divider \[1\] and removable context chip \[2\] appear in the Shopper Agent chat, identifying the product or search term context that the agent is using to answer questions.

![View the first message divider \[1\] and removable context chip \[2\] in the agent chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_context_chip.png)

The agent doesn't apply or remove filters, change the sort order, or change the products the shopper sees on the page. Because the agent runs its own product search, its results can differ from the results on the page. If the agent can't apply a refinement or price range, it searches by search term only.

#### See Also

- [Required Licenses for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_licences.htm&release=264.0.0&type=5 "Before you turn on the B2C Shopper Agent, enable these required licenses.")
- [Enable Context Awareness in the B2C Shopper Agent for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_enable_context_awareness.htm&release=264.0.0&type=5 "Enable context awareness in your Storefront Reference Architecture (SFRA) storefront so that the B2C Shopper Agent can use the product detail page or search results page to provide faster, more relevant answers.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bedd5ec69ba35b609237ae63432ea25067b07a54434b44309fb96c4bc4f8b468
title: Agentforce Merchandising for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_agent_merchant.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 330f70625bbf912dc36bc8bda6d22077443b74164b3465dc0ccebdd7ee76baf2
description: Use the merchant agent to reduce store creation time and grow revenue through data-driven shopper insights. Communicate with Einstein ‌using natural language with fewer clicks and more precision.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Agentforce Merchandising for B2B Stores

Use the merchant agent to reduce store creation time and grow revenue through data-driven shopper insights. Communicate with Einstein ‌using natural language with fewer clicks and more precision.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Watch the video to see how the merchant agent helps you analyze your store performance data and develop strategies that maximize product performance.

If you can’t watch the video in full screen, open the video on a new tab: [Agentforce Merchandising for B2B Stores](https://play.vidyard.com/QamGBkP6mwzHsKz1Ptq5fY).

## Enablement Overview

To launch the merchant agent, first review [Considerations for Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when using Agentforce Merchandising for B2B Stores.") for information about important limitations and support. Next, [Enable Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant_enable.htm&release=264.0.0&type=5 "Use the Merchandising Agent to complete merchandising tasks with natural-language requests.") to tap into the required generative AI capabilities and features. Optionally, [integrate Slack with your B2B merchant agent](https://slack.com/intl/en-in/help/articles/30754346665747-Connect-Salesforce-and-Slack), to interact with the agent directly from Slack.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Slack doesn't support these actions:

- Assign Subscription
- Create Product
- Create Product Bundle
- Get Bundle Status
- Get Product Status
- List Subscription Options
- Update Product Settings

## Use Cases

Admins and merchandisers can use the merchant agent in their everyday tasks in a variety of ways. Here are some examples.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example

Sally, a merchandiser for CRG Brands, wants to create a promotion for the company’s store. She decides to use Agentforce to help her quickly draft a promotion as part of a Halloween campaign. She asks the agent to:

“Create a promotion for the Testa Rossa coffee machine, where the discount is 25% on all orders valid until October 31, 2024.”

The merchant agent uses that utterance and the actions from the Commerce Promotions topic to create a template for the promotion. Together, Sally and the agent fine-tune the promotion using natural language. Sally reviews the promotion, and pleased with the results, she activates it.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example

Sally wants to understand some of the KPIs for the store in a more meaningful way. She turns again to her trusty agent and says:

“Show me the insights for the average order value for this store.”

The Merchandising Agent uses that utterance and the actions from the Insights Business Objectives topic to retrieve the requested data. Sally receives the KPI and Insight Summary and, based on that information, decides the best course of action to move her organizational goals forward.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example

Sally wants to know how the store is performing when it comes to purchases, so she asks the agent about site conversion. Sally asks the agent:

"What is the site conversion rate for the store?"

The merchant agent responds with the change in the average order value for the store over the last 30 days, and highlights the categories that contributed least to the average order value.

With this information, Sally is able to make decisions about marketing tactics, possible promotions, and inventory.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example

Marcus, an Account Manager, notices that one of his key accounts hasn't placed an order in a while and wants to understand if there's a larger revenue trend issue. He asks the merchant agent:

"Show me revenue trends for Acme Corp."

The merchant agent uses that utterance and the Get Account Revenue Trend action to retrieve year-over-year performance data. Marcus receives an interactive card showing the revenue change percentage, current revenue versus prior period, order and average order value, and days since last order. Based on that information, Marcus decides to reach out to the account proactively and click the Draft Win-Back button to create a targeted offer.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example

Lisa, a B2B Merchandising Manager, is reviewing her quarterly account health and wants to understand why revenue has declined for one of her top customers. She asks the merchant agent:

"Show me dropped categories for Acme Corp."

The merchant agent uses that utterance and the Get Account Category Churn action to analyze purchasing patterns. The agent lists the categories the account stopped buying from, the prior period revenue at risk, and Einstein-generated insights about the churn pattern. Based on that information, Lisa decides to create a targeted win-back campaign for the abandoned categories and click the Draft Win-Back Promotion button to launch the offer.

- **[Considerations for Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using Agentforce Merchandising for B2B Stores.
- **[Enable Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant_enable.htm&release=264.0.0&type=5)**  
    Use the Merchandising Agent to complete merchandising tasks with natural-language requests.
- **[Merchandising Agent Subagents](https://help.salesforce.com/s/articleView?id=commerce.comm_merchantagent_subagentslist.htm&release=264.0.0&type=5)**  
    The Merchandising Agent uses subagents to perform specific tasks. Add subagents to the Merchandising Agent in Agentforce Builder.
- **[Manage Catalogs with the Merchant Agent](https://help.salesforce.com/s/articleView?id=commerce.comm_merchantagent_managecatalogs.htm&release=264.0.0&type=5)**  
    The B2B Commerce merchant agent audits your catalog for missing product descriptions, images, and SEO URL slugs. The agent shows your catalog health score on the Store home page in Top Insights and Recommendations. Click Fix Catalog Issues to go to the Catalog Audit page. From Catalog Audit, review the products that need information, edit AI-generated recommendations as needed, and approve the changes you want to apply. Changes aren't applied until you approve them.
- **[Review and Apply Search Merchandising Recommendations](https://help.salesforce.com/s/articleView?id=commerce.comm_merchantagent_searchrecommendations.htm&release=264.0.0&type=5)**  
    Improve product discovery in your webstore with the B2B Commerce merchant agent. The agent analyzes search merchandising opportunities every hour and recommends rules to boost or bury products, pin products in categories, and add search synonyms. Review each recommendation, apply the rules that support your merchandising strategy, or dismiss recommendations that you don't want to use.

#### See Also

- [Trailhead: Agentforce Skills for Merchandising: Quick Look](https://trailhead.salesforce.com/content/learn/modules/agentforce-merchant-quick-look)
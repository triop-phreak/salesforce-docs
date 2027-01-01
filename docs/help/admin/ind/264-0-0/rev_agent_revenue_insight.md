---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 825fba07bd7e18388c5e3cacfc55b08c6bb1fb216a1d6ff236c25dfc83b430a6
title: Agentforce for Revenue Insight
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_revenue_insight.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_revenue_insight.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2501addff5baa63c1201d1ebe26c4d14d2397ddf83bdf5b34e38d2477f2124a1
description: The Revenue Insight Agent brings AI-generated recommendations into the conversation. As reps create a quote, the agent scans the assets on different accounts, evaluating asset data and real-time growth patterns to recommend upsell quantities and best promotions. Reps can also ask the agent to summarize a quote's recommendations, list a quote's products, check for a customer's expiring assets, and create a renewal quote directly from those assets.
products:
  - Revenue Cloud
release: "264"
---
# Agentforce for Revenue Insight

The Revenue Insight Agent brings AI-generated recommendations into the conversation. As reps create a quote, the agent scans the assets on different accounts, evaluating asset data and real-time growth patterns to recommend upsell quantities and best promotions. Reps can also ask the agent to summarize a quote's recommendations, list a quote's products, check for a customer's expiring assets, and create a renewal quote directly from those assets.

When the Revenue Insight Agent creates a renewal quote from a customer's expiring assets, it automatically provides revenue recommendation insights for that quote. The Revenue Insight Agent bases its recommendations on the data available when it runs, and reps decide whether to apply them to a quote.

The Revenue Insight Agent is designed for users who:

- Create or renew quotes and want data-backed recommendations for quantities, promotions, and discounts.
- Manage a renewal book of business and want to catch expiring assets before they lapse.

Use the Revenue Insight Agent to:

- Get a summary of a quote's revenue recommendations.
- List the products on a quote.
- Review promotion or quantity recommendations for a specific product on a quote.
- Find a customer's assets that are nearing expiration and eligible for renewal.
- Create a renewal quote from a customer's expiring assets, with revenue recommendation insights turned on.
- Refresh a specific product for a quote's recommendations to pick up newly active promotions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

1\. Promotions Applicability works only with the First Eligible Promotion evaluation method and doesn't support the Stacked approach.

2\. Quantity Insights require more than one asset history record to be available.

- **[Set Up Revenue Insight Agent](https://help.salesforce.com/s/articleView?id=ind.rev_agent_set_up_revenue_insight.htm&release=264.0.0&type=5)**  
    To use Revenue Insight features, turn on the required features and assign permissions.
- **[Override Revenue Insight Calculations with Custom Apex](https://help.salesforce.com/s/articleView?id=ind.rev_agent_override_insight_calc.htm&release=264.0.0&type=5)**  
    Revenue Insights recommend changes to quote lines, such as an updated quantity for a renewal upsell, using built-in calculation logic. Implement the reserved Revenue Insight provider interface in Apex to replace that logic with your own business rules.
- **[Enable Agentforce Coworker](https://help.salesforce.com/s/articleView?id=ind.rev_agent_coworker.htm&release=264.0.0&type=5)**  
    Give your users access to Agentforce Coworker by assigning the right permission sets and turning on the feature.
- **[Subagent: Quote Summary Recommendations](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_quote_summary_recommendations.htm&release=264.0.0&type=5)**  
    Help users retrieve the recommendation summary at the quote level for a resolved quote.
- **[Subagent: Quote Product List](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_quote_product_list.htm&release=264.0.0&type=5)**  
    Help users retrieve a list of unique products tied to a resolved quote.
- **[Subagent: Quote Line Item Insight](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_qli_insight.htm&release=264.0.0&type=5)**  
    Help users retrieve the promotion and quantity update insights for a product on a resolved quote.
- **[Subagent: Expiring Assets and Renewal](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_expiring_assets_renewal.htm&release=264.0.0&type=5)**  
    Help users find renewal eligible assets on an account nearing their expiration date and generate renewal quotes for eligible assets.
- **[Subagent: Refresh Quote Recommendation](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_refresh_quote_recommendation.htm&release=264.0.0&type=5)**  
    Help users refresh, recalculate, or regenerate the revenue recommendations for a quote's line items, including re-checking for active promotions.
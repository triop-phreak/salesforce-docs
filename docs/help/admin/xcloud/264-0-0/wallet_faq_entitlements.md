---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2999ffd3d0a41d5a126707698f437d14d6267f31e58490c691bab7f7cfb2427b
title: "FAQ: Digital Wallet Credits and Entitlements"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_faq_entitlements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_faq_entitlements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b67d274a5183f2309bd796b5bb004d1d531fd2a27c2588670d19a1339419e6aa
description: Explore common questions regarding how consumption data is calculated and represented in Digital Wallet.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# FAQ: Digital Wallet Credits and Entitlements

Explore common questions regarding how consumption data is calculated and represented in Digital Wallet.

## Does Digital Wallet enforce limits or block services when I exceed my entitlement?

No. Digital Wallet helps you monitor and manage account utilization but it doesn’t:

- Block or throttle any Salesforce service or feature.
- Turn off functionality when your consumption reaches 100%.
- Prevent users from accessing products or features.

Salesforce avoids disabling services to prevent negative business impacts and disruptions to you or your customers. However, you can pause Data 360 services upon receiving consumption alerts. For technical details on implementing this workaround via Flow, see this third-party blog article, [Pause Data 360 Credit Consumption with Flow](https://www.salesforceblogger.com/2025/11/05/pause-data-360-credit-consumption-with-flow/).

## Can I see which specific Agentforce agents or actions are consuming Flex Credits?

Yes, you can see consumption for all agents, including your custom agents.

Digital Wallet provides Flex Credits usage breakdown through standard consumption tags. How to retrieve these insights:

- Out-of-the-box dashboards — Use the Consumption Insights or Consumption Analytics dashboard for pre-built views by agent and action.
- Custom reports — Query the TenantEnrichedUsageEvent DLO and build a report or visualization with the relevant fields.

If creating your own custom report, be sure to include a filter that indicates “Root Resource Type equals BotDefinition.” See the Consumption by Agent report in [Access and View the Consumption Insights Dashboard](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_view.htm&release=264.0.0&type=5 "The Digital Wallet Consumption Insights dashboard gives you an easy entry point to the out-of-the-box (predefined) reports that leverage standard consumption tags. These reports give you a granular view of your consumption by agent, action, and other consumption sources. Each dashboard widget shows a bar chart so you can quickly visualize consumption information, and has a link to its corresponding report.") for a list of filters included in the out-of-the-box report.

  
| Standard Consumption Tag | What It Shows | Where to Find It |
| --- | --- | --- |
| Agent (root resource) | Which Agentforce agent triggered the usage | Consumption Insights by Agent report, or `Root Resource ID or API Name` in TenantEnrichedUsageEvent data lake object (DLO) |
| Action (resource) | Which specific action consumed credits (prompt, service reply, and so on) | Consumption Insights by Action report, or `Resource ID or API Name` in TenantEnrichedUsageEvent DLO |
| Feature name | Category of AI feature (AI Agents, prompt templates, service replies) | Consumption Insights by Feature report |

For more information:

[Get Actionable Insights with Standard Consumption Tags](https://help.salesforce.com/s/articleView?id=xcloud.wallet_usage_tags_overview.htm&release=264.0.0&type=5 "Consumption tags are a framework that provides enhanced transparency into your consumption-based products. Digital Wallet provides a set of standard consumption tags, which are additional metadata alongside the standard billing metrics. These tags provide more granular data that enables you to uncover deeper insights into usage patterns. Reports built with standard consumption tags provide visual representations of what agents, usage types, features, and sources (to name a few) are driving consumption and help you determine where you want to further invest.")

[Track Consumption for Generative AI Prompts for Flex Credits](https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_usage.htm&release=264.0.0&type=5 "For enterprises running Agentforce, tracking consumption by agent, action and usage type might not be enough. But how do you know which Generative AI (GenAI) prompt for Flex Credits is generating the highest consumption? You build a Data 360 report that breaks down consumption by GenAI prompt.")

[Consumption Analytics Consumption Explorer](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_explorer_tab.htm&release=264.0.0&type=5 "The Consumption Analytics dashboard’s Consumption Explorer section contains visualizations that drill down deeper to show consumption based on a specific dimension, such as agent, agent action, or Data 360 source.")

## I see small usage occurring, but my Credits Consumed total hasn't changed. Why?

Digital Wallet displays credits as whole numbers on the card homepage. Small usage amounts are tracked internally but aren’t reflected in the credits consumed total until they accumulate to greater than or equal to 1 credit. Even when the total shows 0, your usage is being recorded in the Salesforce system for billing purposes.

For more information:

[Data Aggregation Types and Calculations in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_aggregation_types.htm&release=264.0.0&type=5 "Dig into the way Digital Wallet amasses and calculates your consumption data within each Digital Wallet card.")

## Why doesn’t “Units Consumed × Multiplier” equal Credits Consumed in the Consumption By Type table?

In Digital Wallet, we round Credits Consumed to the nearest whole number. How Digital Wallet calculates and rounds display values:

- Credits Consumed is calculated precisely, then rounded to the nearest whole number.
- Units Consumed is back-calculated as: Credits Consumed (rounded) ÷ Multiplier, then displayed with 2 decimal places.

The underlying billing data uses full precision. However, in Digital Wallet, both values are independently rounded, so the displayed math doesn’t always align with a manual calculation.

    
| Displayed Units Consumed in Digital Wallet | Actual Units Consumed | Multiplier | Actual Credits Consumed | Displayed Credits Consumed in Digital Wallet |
| --- | --- | --- | --- | --- |
| 47.65 | 47.6467 | 2000 | 95,293.47 | 95,293 |

## My prompt template is categorized differently than expected, such as Standard instead of Basic. Why?

The prompt tier classification that determines the Flex Credits multiplier is based on the LLM model used at execution time, not necessarily what you configured in setup.

Common causes of unexpected classification:

- The model resolved at runtime differs from configuration (model fallback behavior)
- Model tier assignments are updated periodically — a model that was "Basic" is now "Standard"
- Some models have different billing tiers than their naming suggests

How to verify:

- Check the current [Generative AI Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5&language=en_US) help for the latest model-to-tier mapping.
- Note the Prompt ID and execution dates.
- Contact Salesforce Customer Support if the classification doesn't match the documented tier for your model.

For more information:

[Digital Wallet-Enabled Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&release=264.0.0&type=5 "Consumption-based products that have been enabled in Digital Wallet have an associated consumption card on the Consumption Cards tab in Digital Wallet. You can also find links to each product’s rate card and information on what counts as usage (usage types).")
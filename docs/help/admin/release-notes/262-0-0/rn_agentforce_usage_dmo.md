---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2205803254f255f475e0d34e8742de8e3db56df939973b1eb18697c9583b8f0
title: Gain Insights Into Agentforce and Generative AI Consumption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_usage_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_usage_dmo.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47c1e90dcf2b0bd0335c3c3a6219323fd970a3e7d85ecc479ddec3420ebdc199
description: Monitor your AI usage and consumption. The new AiAgentGenerativeAiUsage model contains your Agentforce and generative AI usage including metered and unmetered usage. Updates to the data occur every 5 minutes. Write Data 360 queries and build reports and dashboards. Conduct usage analytics and gain actionable insights into AI consumption across your entire organization.
products:
  - Cross Cloud
release: "262"
---
# Gain Insights Into Agentforce and Generative AI Consumption

Monitor your AI usage and consumption. The new AiAgentGenerativeAiUsage model contains your Agentforce and generative AI usage including metered and unmetered usage. Updates to the data occur every 5 minutes. Write Data 360 queries and build reports and dashboards. Conduct usage analytics and gain actionable insights into AI consumption across your entire organization.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** The AIAgentGenerativeAIUsage model is available starting May 29, 2026.

**How:** If Einstein Audit and Feedback is already turned on, Data 360 creates the data model object and starts streaming data automatically. If it’s turned off, then [turn on Einstein Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: AI Agent Generative AI Usage Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_data_model.htm&language=en_US)
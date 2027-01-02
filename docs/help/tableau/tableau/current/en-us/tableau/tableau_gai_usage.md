---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 802d8f627b50369294164845d04243c05669da3397290ea1c5f68f87c2f5dc1d
title: Billing and Consumption for AI in Tableau
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/en-us/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 340e3b1693dfffcb12aeab26153eff1f068ff2ceef52735b7baab62d3cd7ce24
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
---
[Skip to main content](#main-content)

# Billing and Consumption for AI in Tableau

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

**Note**:If you’re looking for details about AI usage in Tableau Next, see [Billing Considerations for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) in the Salesforce Help Center

AI in Tableau is powered by Einstein Generative AI. To take full advantage of generative AI in Tableau and to get access to the Einstein Trust Layer, there are several steps you’ll complete in both your Salesforce org and in your Tableau Cloud site. For more information, see [Turn on AI for your Tableau Cloud Site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm).

During your Salesforce org setup, you can turn on Einstein Generative AI Audit and Feedback (also known as Audit Trail) to store your Einstein generative AI audit and feedback data in Data 360. This optional feature lets you track the usage of generative AI in your Salesforce org. For more information see [About Generative AI Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) and [Billing Considerations for Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) in the Salesforce help.

When you turn on and use AI in Tableau features, this usage is unmetered, meaning that AI in Tableau features no longer consume credits. This is a change from previous releases.

- Starting in October 2025, AI in Tableau no longer consumes Einstein Request credits for AI usage.
- Starting in October 2026, Audit and Feedback no longer consumes Flex or Data 360 Data Services credits.

## Billing considerations for Tableau Server

When connecting to Tableau Agent in Tableau Server, you’ll use your own LLM provider instance. Any AI tokens will be billed depending on your agreement with your LLM provider, not by Salesforce. For more information, see [Turn On AI in Your Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).

## Digital Wallet

To help you keep track of your usage, you can use Digital Wallet, a free account management tool in Salesforce Data 360 that offers near real-time consumption data for enabled products.

Tableau Agent no longer consumes credits, but you can still use Digital Wallet to view historical credit consumption.

Digital Wallet offers pre-built dashboards showing the number of users, number of requests, and other details. You can also connect to the Digital Wallet tables in Data 360 from Tableau and build visualizations for your consumption data. For more information, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5) and [Query Digital Wallet Data in Tableau](https://help.salesforce.com/s/articleView?id=xcloud.wallet_query_tableau_data.htm&type=5) in the Salesforce help.
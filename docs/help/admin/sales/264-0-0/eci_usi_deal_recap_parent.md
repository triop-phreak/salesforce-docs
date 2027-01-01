---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb1270b8ddc07bab54d571aed380b43126d1a0b35466d8ca7fb4ae7819750e01
title: Deal Recap Powered by Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eci_usi_deal_recap_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eci_usi_deal_recap_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 247e04c1256e51102b002b147d29c83a1412b5d295c0fc861cf971688e1c47a2
description: Summarize the history of closed opportunities, helping your team understand why a deal was won or lost with Deal Recap.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Deal Recap Powered by Einstein Generative AI

Summarize the history of closed opportunities, helping your team understand why a deal was won or lost with Deal Recap.

| Available in: Lightning Experience |
| --- |
| Available in Einstein Conversation Insights in **Agentforce 1 Sales** Edition and Agentforce for Sales add-on license. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Deal Recap is available to customers who enable Einstein Conversation Insights for the first time starting in Spring ‘26. This feature is currently not supported for existing Einstein Conversation Insights customers whose data is scheduled for migration to the Salesforce Platform in Summer ‘26. See [Einstein Conversation Insights Data Is Moving to the Salesforce Platform](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_eci_to_core_announcement.htm&release=258&type=5&language=en_US).

Deal Recap uses Einstein to analyze your closed opportunity data—including emails, calls, and field history—to generate a concise summary of the dealʼs lifecycle.

With Deal Recap, sales reps and leaders get an AI-generated overview of key events and interactions that led to the outcome. Sales reps can also regenerate the recap if they want to update any opportunity data being used to make sure that the historical record is accurate.

Deal recaps appear on the opportunity record page for Closed Won or Closed Lost opportunities and in Pipeline Inspection. You can customize deal recaps by selecting which data is used, adding custom data, and tailoring the prompt to control the recap’s output and format.

By default, recaps are generated for all opportunities, but you can specify which opportunities can generate a recap. If there isn’t enough data to produce a meaningful recap, the recap doesn’t appear. Deal recaps are visible only to users who have the required permission sets and access to the specific opportunities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note This feature does not draw down credits for AI usage if your org has Agentforce for Sales, Service, or Industry add-on license, or if your org has Agentforce 1 Edition for Sales, Service, or Industry. For more information on generative AI credit consumption, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&type=5&language=en_US). Credits can still be consumed by data services in Data 360 and other related usage.

- **[Set Up Deal Recap](https://help.salesforce.com/s/articleView?id=sales.eci_usi_setup.htm&release=264.0.0&type=5)**  
    To generate summaries for closed opportunities, turn on Opportunity Closing Recap, configure which field you want to use for closing notes, and assign the required permissions for your team.
- **[Understand Deal Outcomes by Generating Closing Recaps](https://help.salesforce.com/s/articleView?id=sales.eci_usi_understand_deal_outcomes.htm&release=264.0.0&type=5)**  
    Generate an AI-powered summary of a closed opportunity to capture the history of the deal and the reasons for its outcome.
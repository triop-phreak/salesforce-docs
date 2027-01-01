---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26a1bf7c7f9d3cbb6e0227e3a3a4a02265ce2c3183dc4e90dd716ad7e2990f68
title: Gain Agent Observability Insights Without Consuming Data 360 Credits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_observability_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_usage.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c2e98e83c8e32a05648a8d74a7cbc5cf2b5dbc3c348b0a1f607f64544f3d279
description: Gain comprehensive agent monitoring and insights with Agent Analytics and related tools—without credit consumption overhead. For agent observability features, data collection, metrics calculations, queries, reports, and dashboards no longer consume Data 360 credits.
products:
  - Cross Cloud
release: "262"
---
# Gain Agent Observability Insights Without Consuming Data 360 Credits

Gain comprehensive agent monitoring and insights with Agent Analytics and related tools—without credit consumption overhead. For agent observability features, data collection, metrics calculations, queries, reports, and dashboards no longer consume Data 360 credits.

**What:** Agentforce Session Tracing, Einstein Audit and Feedback, Agent Analytics, and related features no longer consume credits for these Data 360 billing categories: Batch Data Pipeline, Data Queries, and Streaming Calculated Insights. Data Storage consumption still applies if the storage used exceeds the amount allocated.

The Knowledge/RAG Quality Data and Metrics feature no longer consumes Data 360 credits. However, it still consumes Flex credits because an LLM scores retrieval quality.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note These enhancements are available in production and sandbox orgs, and for Government Cloud customers.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Setup for AI agents is available on the desktop site.

**When:** This feature is available on a rolling basis starting the week of July 13, 2026.

**How:** This change occurs automatically when the update is deployed in your Salesforce org. Thereafter, Digital Wallet shows historical Data 360 credit consumption data but no new Data 360 credit consumption for these features.

#### See Also

- [_Salesforce Help_: Set Up Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Einstein Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_setup.htm&type=5&language=en_US)
- [_Salesforce Help_: Billing Considerations for Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_usage_types.htm&type=5&language=en_US)
- [_Salesforce Help_: Billing Considerations for Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5&language=en_US)
- [_Salesforce Help_: Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US)
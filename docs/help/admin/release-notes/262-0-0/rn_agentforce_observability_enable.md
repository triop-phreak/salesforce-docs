---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f36545f503a0fc7782630086c53ab9efaba12e32700e1ccfcca0adf5e43c76ba
title: Get Always-On Insights with Agent Observability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_observability_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_enable.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90144370f99ac8e2995804f72a169b72b0c7637c2c6e11b3fab1e6dcfbf8c9b8
description: For new Salesforce orgs only, turning on Agentforce automatically turns on agent observability features by default. Data collection starts for Agentforce Session Tracing, Audit and Feedback, and related features. The observability user experience is available in Agent Analytics and Agentforce Studio.
products:
  - Cross Cloud
release: "262"
---
# Get Always-On Insights with Agent Observability

For new Salesforce orgs only, turning on Agentforce automatically turns on agent observability features by default. Data collection starts for Agentforce Session Tracing, Audit and Feedback, and related features. The observability user experience is available in Agent Analytics and Agentforce Studio.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Automatic enablement is available in new production and sandbox orgs, and for Government Cloud customers. Automatic enablement occurs in orgs with a single dataspace only. For orgs with multiple dataspaces, you are required to manually select the target dataspace to store observability data.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Setup for AI agents is available on the desktop site.

**When:** This feature is available on a rolling basis starting the week of August 3, 2026.

**How:** When Agentforce is turned on in a new org, agent observability features are automatically turned on. From Setup, in the Quick Find box, enter Audit, and then select **Einstein Audit, Analytics, and Monitoring Setup**.

- ![Setup with Audit and Feedback, Knowledge/RAG Quality Data and Metrics, Agentforce Session Tracing, and Agent Optimization turned on.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_observability_setup_improvements.png)

For all other orgs, you can turn on any of these features manually in **Einstein Audit, Analytics, and Monitoring Setup**.

#### See Also

- [_Salesforce Help_: Set Up Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_setup.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Einstein Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_setup.htm&type=5&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb593a6328c34a4d2d54cf95b7b64b04f8d3d5c3e2e16bf139b4f0333ac6f21c
title: Map Voice Call Data in Agentforce Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_observability_voice_call_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_voice_call_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e650bb82600aa5eb988d6089d5d20186180cac30a872b5eaae617631fb45ad9
description: Analyze voice interactions alongside agent sessions by mapping Voice Call data to the Agentforce Analytics Foundations data model. Voice Call is added automatically when you enable the Session Tracing Data Model.
products:
  - Cross Cloud
release: "264"
---
# Map Voice Call Data in Agentforce Analytics

Analyze voice interactions alongside agent sessions by mapping Voice Call data to the Agentforce Analytics Foundations data model. Voice Call is added automatically when you enable the Session Tracing Data Model.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Salesforce Foundations or Agentforce 1 Edition, where Agent Optimization and Agent Analytics are turned on.

**When:** Voice Call data mapping is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of October 19, 2026. Go to [trust.salesforce.com](https://trust.salesforce.com/) for exact dates.

**Who:** To use Agent Optimization and related analytics, users need the Access Agentforce Optimization and Data Cloud User permission sets. To view Agent Analytics dashboards, users also need the CRM Analytics User or Einstein Analytics Plus permission set. To map Voice Call, users need access to either Service Cloud Voice or Native Voice.

**How:** When you enable the Session Tracing Data Model, Voice Call is automatically added to the Agentforce Analytics Foundations data model.

- When the Voice Call installation succeeds and you have the required Voice access, Voice Call appears as a mapped object in the semantic data model.
- When you don't have the required Voice access or the Voice Call installation fails, Voice Call appears gray as an unmapped object in the semantic data model.
- When mapped, the Voice Call DMO includes these fields:
    - **Created Date**
    - **Disconnect Reason**
    - **ID**
    - **Quality Score**

#### See Also

- [_Salesforce Help_: Data Model and Calculated Fields for Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_data_model.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7f7168031358278c68174e9ddc343055b9f1f6e7590e9a9baecab9fd448d403
title: Explore Your Data with the Data 360 Data Q&A Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_data_qna_agent_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_data_qna_agent_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcb7e7426b6bcb186d8f276d3911314ef7ec03e4a5924a9cbf0da4278c4f9159
description: Ask questions about your Data 360 data in natural language and get answers without writing SQL. The Data Q&A Agent interprets your question, generates and runs a SQL query, and returns an explanation, data table, and charts. Add semantic enrichments to improve the agent's understanding of your business terminology and calculations.
products:
  - Cross Cloud
release: "262"
---
# Explore Your Data with the Data 360 Data Q&A Agent

Ask questions about your Data 360 data in natural language and get answers without writing SQL. The Data Q&A Agent interprets your question, generates and runs a SQL query, and returns an explanation, data table, and charts. Add semantic enrichments to improve the agent's understanding of your business terminology and calculations.

**Where:** This change applies to Data 360 Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is generally available starting in July 2026.

**Why:** Your business and end users can get answers from Data 360 data without knowing SQL or the underlying data model. Because the agent is read-only, it can't modify data, and it respects each user's data access permissions.

**How:** To turn on Data 360 Data Q&A, go to the Feature Manager page in Setup. Enabling the feature deploys an out-of-the-box agent with the Data 360 Data Q&A action in Agentforce Builder. Your users can then ask questions in the Data Q&A Agent chat panel and refine results with follow-up questions.

#### See Also

- [_Salesforce Help_: Enable Data Q&A Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_data_qna_agent.htm&language=en_US)
- [_Salesforce Help_: Use the Data Q&A Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_data_qna_use.htm&language=en_US)
- [_Salesforce Help_: Guide Data Q&A with Semantic Enrichments](https://help.salesforce.com/s/articleView?id=data.c360_a_semantic_enrichments_overview.htm&language=en_US)
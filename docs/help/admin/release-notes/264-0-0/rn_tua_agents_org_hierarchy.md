---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58ddce6b188704dd2d9daab73490e97731982cfa22be9891fc73fff13d43baff
title: Ask Questions About Organization Hierarchy with Tableau Agent in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_agents_org_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_agents_org_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd4c88a3625a7b7077638e7a2376f1e9d8d040658cd9af6db9564981a28001cf
description: Ask Tableau Agent critical business questions like "What's my team's revenue?" or "How is my region performing?" without the need for separate metric definitions for each organizational level.
products:
  - Cross Cloud
release: "264"
---
# Ask Questions About Organization Hierarchy with Tableau Agent in Tableau Next

Ask Tableau Agent critical business questions like "What's my team's revenue?" or "How is my region performing?" without the need for separate metric definitions for each organizational level.

When an organizational hierarchy is defined in a semantic model used by Tableau Agent, the agent recognizes and can answer questions about that organization. Define a role or manager hierarchy once in a semantic model, and your users can explore questions about that organization across visualizations and dashboards, or with conversational analytics in Tableau Agent.

![Tableau Agent answering a question about an org with an automatic breakdown of 7 org members](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_agent_org_hierarchy.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note

This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**Where:** This change applies to Data 360 in Enterprise and Unlimited editions where Tableau Semantics is enabled, and Tableau Next in Enterprise, Performance, and Unlimited editions with Tableau Agent enabled for conversational analytics.

**When:** Available starting in September 2026.

**Who:** Set up steps are for admins with required permissions for Data 360, Semantic Model Builder, Tableau Next, Agentforce Builder.

**How**: Add an organizational hierarchy (Role Hierarchy or Manager Hierarchy) as a logical view in a semantic model. When Tableau Agent queries that semantic model, the agent automatically understands who reports to whom and dynamically aggregates data based on a position in the organization.

1. In Data Cloud > Tableau Semantics, set up an organizational hierarchy for a semantic model. For more information, see [Manage Organizational Hierarchies in Tableau Semantics (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_sl_org_hierarchy.htm&release=262&type=5&language=en_US) and [Organizational Hierarchies in Tableau Semantics (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_overview.htm&type=5&language=en_US). Requires Data Cloud Architect permission.
2. In Agentforce Builder, create a Tableau Agent based on the Analytics and Visualization V2 template. For more information, see [About Conversational Analytics in Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5&language=en_US).
3. Ask a question with Tableau Agent in a context with an organizational hierarchy.
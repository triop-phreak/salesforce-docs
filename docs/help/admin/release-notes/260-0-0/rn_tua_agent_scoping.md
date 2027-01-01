---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f80d153e0116ddfb7f105e1d4d9d8461cf788a0ec33a922dc22f89a8a7798982
title: Use Agent Scoping to Support Contextless Questions in Concierge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_agent_scoping.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_agent_scoping.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b533f6da39a5c5f2a6509e156261d8aa5120bc5a2c941254196f593a4df13132
description: "Admins in Tableau Next can define a secure, approved list of semantic models for each analytics agent that uses the pre-built Data Analysis subagent to power the Concierge: Analytics Q&A experience. Analysts can view the approved list of semantic models for an agent, but can't modify the list."
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use Agent Scoping to Support Contextless Questions in Concierge

Admins in Tableau Next can define a secure, approved list of semantic models for each analytics agent that uses the pre-built Data Analysis subagent to power the Concierge: Analytics Q&A experience. Analysts can view the approved list of semantic models for an agent, but can't modify the list.

Agent Scoping controls which semantic models can be searched by an analytics agent when a user asks a question using Concierge with no dashboard or metric context. Contextless situations include when Concierge is being used in Slack or embedded in a page with no Tableau Next assets. The list of approved semantic models defined for an agent is called a fallback list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Fallback lists of semantic models can only be created for active agents that use the Data Analysis subagent with the Analyze Data action. The active agents can be based on the Analytics and Visualization agent template or a custom agent based on the Agentforce Employee Agent template.

When a user asks questions in Concierge with a dashboard or metric context, the agent uses the semantic models associated with the dashboard or metric instead of the fallback list of approved models.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**When:** Available starting in April 2026.

**How:** In Tableau Next, admins can select Agent Scoping, select an active agent, and add semantic models from the same org to create a fallback list of semantic models for contextless surfaces.

#### See Also

- [_Salesforce Help_: Set Up Agent Scoping](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agent_scoping.htm&language=en_US)
- [_Salesforce Help_: Concierge: Analytics Q&A in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&language=en_US)
- [_Salesforce Help_: Supported Questions and Surfaces for Concierge: Analytics Q&A](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_surfaces_questions.htm&language=en_US)
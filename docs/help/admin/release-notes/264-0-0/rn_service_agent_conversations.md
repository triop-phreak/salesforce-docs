---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddacbbb770fe83c42c2d2b99e58658565397a01ec8cc4977075220f8e17279a3
title: Monitor Each Help Agent and Their Conversations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_agent_conversations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_agent_conversations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67cdf9c154802052d6e61bbf4e4db50500562126303b1c46dd6ac3e05479f5d1
description: See how well one Help Agent resolves customer questions, and investigate the billing outcome for a specific conversation. For each session, drill down to review the customer intent, agent response, response quality score, and billing outcome. Use those details to refine agent instructions, update the grounded knowledge, or adjust the escalation flow.
products:
  - Cross Cloud
release: "264"
---
# Monitor Each Help Agent and Their Conversations

See how well one Help Agent resolves customer questions, and investigate the billing outcome for a specific conversation. For each session, drill down to review the customer intent, agent response, response quality score, and billing outcome. Use those details to refine agent instructions, update the grounded knowledge, or adjust the escalation flow.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. The Help Agent add-on license is required.

**Who:** To view resolution analytics, users need the View Help Agents and the Data Cloud User permission sets.

**How:** In the Help Agents tab, select the agent and review its resolution results on the Overview subtab.

![Overview of one Help Agent, with billing outcomes over time and billing outcome details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/help_agent_analytics.png)

In the Billing Outcome Details section, click a billing reason to view details about all sessions with that reason. To inspect a Help Agent session, click **View Session Details**. The session details appear on the Help Agent Sessions page.

![Details about Help Agent sessions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/help_agent_sessions.png)

#### See Also

- [_Salesforce Help_: View Resolution Analytics](https://help.salesforce.com/s/articleView?id=service.help_agent_view_analytics.htm&language=en_US)
- [_Salesforce Help_: Analyze Data with Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&language=en_US)
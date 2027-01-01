---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdb2a33c8750f97292245f0c1c87bc467e6af453c72f3fe99fbddf39b7ada5d1
title: Ask Data Questions and Get Tableau Agent Answers in Agentforce Coworker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_agents_agentforce_coworker.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_agents_agentforce_coworker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96e3790815f95656cb4d0c01a098fb30b0b89d972d9dfa53e0e161fd935ded08
description: When Tableau Agent is enabled for Agentforce Coworker, you can ask data questions in Coworker and get answers, charts, and explanations from Tableau Next.
products:
  - Cross Cloud
release: "264"
---
# Ask Data Questions and Get Tableau Agent Answers in Agentforce Coworker

When Tableau Agent is enabled for Agentforce Coworker, you can ask data questions in Coworker and get answers, charts, and explanations from Tableau Next.

Get access to the analytical capabilities of Tableau Agent directly in Agentforce Coworker, alongside other tools and agents that are part of your Salesforce workflow.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions, and to Data 360. Agentforce Coworker is available in Enterprise, Unlimited, and Agentforce 1 Editions.

**How:** Agentforce Coworker can discover and route questions to Tableau Agents that are based on the Analytics and Visualization V2 template.

When you ask a question in Agentforce Coworker, Coworker determines whether it can answer or if it needs to route the question and conversation to an agent. Coworker finds Tableau Agent based on its name, the content and intent in the agent description, and in its capabilities.

You can test Coworker by asking questions such as:

- "What agents are available to me?" Confirm the agent is listed.
- "Use Tableau Agent. What are the top-selling products by revenue?" This question explicitly directs Coworker to discover and route your question to a specific agent.
- "How much new pipeline was generated this month?" Coworker considers this implicit question to discover an agent based on its description and capabilities.

For detailed steps and more information, follow the steps in [Enable Tableau Agent for Conversational Analytics in Agentforce Coworker](https://help.salesforce.com/s/articleView?id=analytics.tua_enable_tableau_agent_agentforce_coworker.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note When setting up Tableau Agent for use with Agentforce Coworker, keep these best practices in mind.

- The Tableau Agent must be based on the Analytics and Visualization template.
- The Tableau Agent must be activated to be discoverable and expected users must have access to the agent.
- The agent should have a description that is unique and provides context for Coworker to determine implied intent. Users can also directly ask Coworker to "Use <Agent Name>" in their prompt if they know the agent they want to use.
- The agent must have one or more semantic models assigned to it in Tableau Next > Agent Settings > Agent Scoping.

#### See Also

- [Enable Tableau Agent for Conversational Analytics in Agentforce Coworker](https://help.salesforce.com/s/articleView?id=tua_enable_tableau_agent_agentforce_coworker.htm&language=en_US)
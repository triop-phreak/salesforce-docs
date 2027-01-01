---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ab0039947e1a5cff2b998850c6f6c70496a837769559ba381806f7f700669b2
title: Orchestrate Other Agents (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_agentforce_orchestrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_orchestrate.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10c39682a68c26c8bafe8e92554e91b189e72da39ebe87d0840c4c242ca0c829
description: Extend your agent’s capabilities with Multi-Agent Orchestration for Agentforce (Beta). Connect your agent with other specialized agents in your Salesforce org. Together they can collaborate seamlessly on complex tasks. By providing a single, unified point of contact, connected subagents help your users accomplish more without juggling multiple disconnected sessions.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Orchestrate Other Agents (Beta)

Extend your agent’s capabilities with Multi-Agent Orchestration for Agentforce (Beta). Connect your agent with other specialized agents in your Salesforce org. Together they can collaborate seamlessly on complex tasks. By providing a single, unified point of contact, connected subagents help your users accomplish more without juggling multiple disconnected sessions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Multi-Agent Orchestration for Agentforce is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer. Use of this beta service is at the Customer's sole discretion.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** Multi-Agent Orchestration for Agentforce (Beta) features start rolling out the week of May 4, 2026. Certain features may come in a subsequent roll out. For example: support for custom variables and a unified trace view in NGA that shows a connected subagent's trace in detail.

**How:** In Agent Builder, open an agent in a draft state. This agent serves as your orchestrator agent. From the Explorer panel, click **+** and select **Connect Agent as Subagent (Beta)**. Select one or more available agents that you want your agent to connect to, then select **Add to Agent** to add your selections to the Explorer.

![Connected subagents in Agentforce Builder Explorer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_agentforce_orchestrate_explorer.png)

For each connected subagent, customize its description to govern its behavior within the context of your orchestrator agent.

![Agent card for a connected subagent in Agentforce Builder with the description field highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_agentforce_orchestrate_agent_card.png)

If your orchestrator agent uses Agent Router, specify any logic or instructions for routing conversations to the connected subagent. In Canvas view, manually add each connected subagent under **Actions Available for Reasoning**. Then use the @ symbol to reference it in the Instructions.

![Agent Router in the Canvas view: the Instructions field references a connected subagent, and the same subagent appears under Actions Available For Reasoning.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_agentforce_orchestrate_agent_router.png)

#### See Also

- [_Salesforce Help_: Multi-Agent Orchestration (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_orchestrate.htm&language=en_US)
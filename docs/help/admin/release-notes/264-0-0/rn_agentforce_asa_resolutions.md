---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72c89c8f1381714d90c2f1d16e11bdc1dec2651ef2aa7805143a187f1c5bc6c9
title: Pay Per Resolution for Your Agentforce Service Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_asa_resolutions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_asa_resolutions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b809be859f3f65d22c35719c3f61f05ccab93e25149f31acb9486bb8d161bb9
description: Opt in to resolution-based billing for your Agentforce Service agent, so you’re metered only when the agent resolves your customer’s question or request. By default, your agent is metered by agent action, and consumption varies based on the complexity of your agent and a given conversation. With resolution-based billing, each resolution consumes the same number of Flex Credits, no matter how many actions or tokens the agent uses along the way. Choose the option that best fits how your agent is used and how you prefer to budget.
products:
  - Cross Cloud
release: "264"
---
# Pay Per Resolution for Your Agentforce Service Agent

Opt in to resolution-based billing for your Agentforce Service agent, so you’re metered only when the agent resolves your customer’s question or request. By default, your agent is metered by agent action, and consumption varies based on the complexity of your agent and a given conversation. With resolution-based billing, each resolution consumes the same number of Flex Credits, no matter how many actions or tokens the agent uses along the way. Choose the option that best fits how your agent is used and how you prefer to budget.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Resolution-based billing requires Help Agent Resolutions, Agentforce Self-Service Login, or Agentforce Self-Service Member. If you’re interested in resolution-based billing for Agentforce Service agents, contact your Salesforce Account Executive.

**When:** This change is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of November 9, 2026.

**How:** From your Agent Settings page in Agentforce Builder, in the Billing section, specify whether you want to be metered by action or resolution.

![Billing section of the Agent Settings page with Resolutions selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/agentforce/rn_agentforce_asa_resolutions2.png)

Or you can modify your agent’s script.

```
config:
    developer_name: "Support_Agent"
    agent_label: "Customer Support Agent"
    billing:
        mode: "RESOLUTION_BASED"
```

Whether a conversation is considered resolved or unresolved is determined by a combination of user feedback and escalation. To make sure that successful outcomes are counted as resolutions, customize your agent to prompt your customer for feedback after completed tasks and before escalating to a service rep. Use the Feedback Manager subagent and the Submit Conversation Feedback action from the asset library.

#### See Also

- [_Salesforce Help_: Agentforce Service Agent Billing Modes](https://help.salesforce.com/s/articleView?id=ai.service_agent_resolutions.htm&language=en_US)
- [_Salesforce Help_: How Agentforce Help Agent Is Billed](https://help.salesforce.com/s/articleView?id=service.help_agent_billing.htm&language=en_US)
- [_Salesforce Help_: Agentforce Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US)
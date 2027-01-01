---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2245c82c310e9a43dd44bb559de71858ce372d3ec6e83b0c8d499ce07c646b70
title: Resolution Analytics Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a48f9dd900054540c369a63f3f5f4e507451970662cd07141a0f5812b6436b56
description: Use the billing resolution analytics charts to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Use this guidance to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Then take the recommended actions, such as reviewing escalation flows, updating the grounded knowledge, or refining the welcome greeting.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Resolution Analytics Metrics

Use the billing resolution analytics charts to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Use this guidance to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Then take the recommended actions, such as reviewing escalation flows, updating the grounded knowledge, or refining the welcome greeting.

The Resolution Analytics page shows these metrics.

 
| Metric | Description |
| --- | --- |
| Total Conversations | The total number of conversations had by Help Agents that could result in a billable resolution outcome. Only resolved conversations are billed: Voice = 10 minutes (or any fraction) and Messaging = 2 hours (or any fraction). |
| Resolution Rate | The rate of conversations resolved by Help Agents. A conversation is considered resolved when: There were at least 2 turns after the initial welcome message from the agent, no escalation to a service rep or to a case occurred, and no negative user feedback given. |
| Rate of Escalations without Feedback | Rate of Help Agent conversations escalated to a service rep or case within the billing window (2 hours for messaging, 10 minutes for phone), counted only when no feedback was given. |

The Resolution Analytics page also shows charts. See [Resolution Analytics Charts and Actions](https://help.salesforce.com/s/articleView?id=service.help_agent_chart_guidance.htm&release=264.0.0&type=5 "Use the billing resolution analytics charts to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Use this guidance to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Then take the recommended actions, such as reviewing escalation flows, updating the grounded knowledge, or refining the welcome greeting.").
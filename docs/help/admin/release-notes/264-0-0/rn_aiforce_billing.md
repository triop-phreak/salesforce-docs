---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9acb2356cdd2897cf0a2280078a7515bf2450ddef4530dd544f4446f15872dd2
title: Plan for Credit Usage from Third-Party Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aiforce_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aiforce_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 555c7adc3bd7eb89c451e7025b5fb91e104d5c7a82472fa0d10e8b3888afdf3c
description: Third-party agents that work in Salesforce through the Headless Toolkit, directly or over Model Context Protocol (MCP), perform Agent Actions that can consume Flex Credits. Salesforce classifies each action as standard or advanced and meters the outcome of the operation, not the intermediate steps. Metering doesn't start until Salesforce gives 30 days' written notice.
products:
  - Cross Cloud
release: "264"
---
# Plan for Credit Usage from Third-Party Agents

Third-party agents that work in Salesforce through the Headless Toolkit, directly or over Model Context Protocol (MCP), perform Agent Actions that can consume Flex Credits. Salesforce classifies each action as standard or advanced and meters the outcome of the operation, not the intermediate steps. Metering doesn't start until Salesforce gives 30 days' written notice.

Billing depends on the type of agent and the type of action. Personal agents assist individual users with tasks within Salesforce. Enterprise agents operate at the organizational level without assignment to specific users (registration for enterprise agents will be available later). Both types of agent actions are tracked either as standard or advanced.

- **Standard Actions:** Single requests where agents can create, read, update, or delete data, including records or metadata.
- **Advanced Actions:** Non-standard operations, including record-triggered flows, Apex triggers, direct calls to Flow or Apex, or business process APIs.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** The Headless Toolkit App is on a staggered basis starting December 8, 2026.

**Who:** Customers connecting Salesforce to a third-party agent.

**How:** Register and authenticate every third-party agent through an agentic identity in the Headless Toolkit app. After you register personal agents, your org receives a monthly allotment of Agent Actions, and Flex Credits are consumed only after that allotment runs out. To check the multiplier for each usage type, see the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/).

#### See Also

- [_Salesforce Help_: Manage Third-Party Agents with the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app.htm&language=en_US)
- [_Salesforce Help_: Prepare Your Org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&language=en_US)
- [_Salesforce Developers_: Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24beea2af1ce374d5a4776916d1d823e3e4f6f973e7d1772f9cccb2df428bcfb
title: Flex Credits Billable Usage Types for Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/aif_flex_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.aif_flex_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92bb0ddc6f2424320d927a2e46142f282912409765a0ebde3f804b7485b42378
description: Agentic API usage, either direct invocation or through a Salesforce Model Context Protocol (MCP) can impact Flex Credit consumption when agents are registered. Every Agent Action is either standard or advanced. Salesforce meters the outcome of the operation, not the intermediate processing steps.
products:
  - Platform
release: "264"
---
# Flex Credits Billable Usage Types for Agent Actions

Agentic API usage, either direct invocation or through a Salesforce Model Context Protocol (MCP) can impact Flex Credit consumption when agents are registered. Every Agent Action is either standard or advanced. Salesforce meters the outcome of the operation, not the intermediate processing steps.

## Salesforce Platform: Agent Action Usage Types

Four usage types track actions that registered third-party agents perform on the Salesforce Platform. To check multipliers for each usage type, see the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/). Your contract determines the cost of each credit.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_important.png)

Important Agent Actions aren’t metered until Salesforce gives 30 days’ written notice.

 
| Billing Category | Description |
| --- | --- |
| Standard Agent Action- Personal | Usage is calculated based on personal agent interactions that involve a single request. For example, agents can create, read, update, or delete data (including records or metadata). |
| Advanced Agent Action-Personal | Usage is calculated based on non-standard personal agent operations. Example operations include record-triggered flows, Apex triggers, direct calls to Flow or Apex, or business process APIs. |
| Standard Agent Action- Enterprise | Usage is calculated based on enterprise agent interactions that involve a single request. For example, agents can create, read, update, or delete data (including records or metadata). |
| Advanced Agent Action-Enterprise | Usage is calculated based on non-standard enterprise agent operations. Example operations include record-triggered flows, Apex triggers, direct calls to Flow or Apex, or business process APIs. |

After they’re available, find consumption cards for these usage types in Digital Wallet.

#### See Also

- [_Salesforce Help_: How Third-Party Agents Are Metered](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_meter_third_party_agents.htm&language=en_US)
- [_Salesforce Help_: About Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5f447600a94569ed289c5a511d1d354658db3ffe38a5aac5ede76019b3f2ddd
title: Billing Considerations for Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/aif_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.aif_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf3aec95a6a60ab3c8dc089755275ffc60b875eb03c650fa2b0aca2a0436b056
description: "AIforce allows AI agents to work with Salesforce without going through the Salesforce user interface. Agent Actions are calls made by a registered third-party agent to the Salesforce Platform, whether directly or over Model Context Protocol (MCP). Each action carries the Headless Toolkit capabilities that registration unlocks: the agent's own identity, scoped access, metadata-driven agent UI, Metadata Grounding, and the Headless Experience Layer (HXL). Registered third-party agents perform work in Salesforce through Agent Actions."
products:
  - Platform
release: "264"
---
# Billing Considerations for Agent Actions

AIforce allows AI agents to work with Salesforce without going through the Salesforce user interface. Agent Actions are calls made by a registered third-party agent to the Salesforce Platform, whether directly or over Model Context Protocol (MCP). Each action carries the Headless Toolkit capabilities that registration unlocks: the agent's own identity, scoped access, metadata-driven agent UI, Metadata Grounding, and the Headless Experience Layer (HXL). Registered third-party agents perform work in Salesforce through Agent Actions.

## Agent Types

There are two types of third-party agents (including agents developed by you or your company) that use the Headless Toolkit app. Each type requires a one-time account registration for the applicable agent.

- **Personal agents:** Individuals use an AI assistant to get their own work done in Salesforce.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)
    
    Note Personal agents may also be referred to as user agents.
- **Enterprise agents**: Agents that work on behalf of the organization and aren’t aligned to specific users. Registration for enterprise agents will be available later.

You must register and authenticate all third-party agents interacting with Salesforce via an agentic identity, whether they connect to an MCP server or access Salesforce APIs directly.

## Salesforce Platform Usage

Every request that the agent makes, directly or over MCP, is an Agent Action. There are four usage types that have different multipliers according to the updated rate card.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:14.285714285714285%"> <col style="width:28.57142857142857%"> <col style="width:57.14285714285714%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>DIGITAL WALLET CONSUMPTION CARD</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>USAGE TYPE</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>DESCRIPTION</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Flex Credits</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Agent Action: Personal</td><td class="slds-cell-wrap" style="vertical-align:top;">Usage is calculated based on personal agent interactions that involve a single request. For example, agents can create, read, update, or delete data (including records or metadata).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Flex Credits</td><td class="slds-cell-wrap" style="vertical-align:top;">Advanced Agent Action: Personal</td><td class="slds-cell-wrap" style="vertical-align:top;">Usage is calculated based on non-standard personal agent operations. Example operations include record-triggered flows, Apex triggers, direct calls to Flow or Apex, or business process APIs.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Flex Credits</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Agent Action: Enterprise</td><td class="slds-cell-wrap" style="vertical-align:top;">Usage is calculated based on enterprise agent interactions that involve a single request. For example, agents can create, read, update, or delete data (including records or metadata).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Flex Credits</td><td class="slds-cell-wrap" style="vertical-align:top;">Advanced Agent Action: Enterprise</td><td class="slds-cell-wrap" style="vertical-align:top;">Usage is calculated based on non-standard enterprise agent operations. Example operations include record-triggered flows, Apex triggers, direct calls to Flow or Apex, or business process APIs.</td></tr></tbody></table>

## Agent Action Usage

Based on a company’s agent usage, there can be impacts on billing for registered agents. After enterprise registration is available, registerd enterprise agents consume Flex Credits from the first operation. However, after a customer registers a personal agent, those personal agents can draw from a monthly allotment of agent actions ("Allowance"). If personal agents wihtin an org use actions beyond the monthly capacity, Flex Credits are then consumed.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_important.png)

Important Personal agents in active production orgs will only consume Flex Credits after your Allowance runs out. No metering occurs in sandboxes, scratch orgs, and Developer Edition orgs. Partners, admins, and developers can build, test, and support solutions without drawing down credits.

Agent Action multipliers are already stated in the Flex Credits Rate Card but actual metering will not start until Salesforce gives 30 days' written notice. To check multipliers for each usage type, see the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/). Your contract determines the cost of each credit. Salesforce Platform usage will be available in Digital Wallet later.

## Personal Agent Capacity

The agent action capacity reflects the amount received per user per month. The capacity of each license pools at the org level and resets monthly. As a result, the org’s total capacity scales with the number of licenses purchased.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Edition</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Monthly Agent Actions (per user)</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Starter</td><td class="slds-cell-wrap" style="vertical-align:top;">200</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Pro Suite</td><td class="slds-cell-wrap" style="vertical-align:top;">200</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enterprise</td><td class="slds-cell-wrap" style="vertical-align:top;">500</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unlimited</td><td class="slds-cell-wrap" style="vertical-align:top;">500</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce 1</td><td class="slds-cell-wrap" style="vertical-align:top;">12,500</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Core</td><td class="slds-cell-wrap" style="vertical-align:top;">5,000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Advanced</td><td class="slds-cell-wrap" style="vertical-align:top;">5,000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Max</td><td class="slds-cell-wrap" style="vertical-align:top;">12,500</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce add-ons</td><td class="slds-cell-wrap" style="vertical-align:top;">5,000</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Agent Action Allowance is not given to Contact, Group, Essentials, Professional, Performance, or Einstein 1 Editions.

## Agent Action Considerations

- One request is one Agent Action. A request is one call to Salesforce and back. The action counts once, no matter how many records the request returns and no matter what automation it sets off.
- The tier depends on what the request does.
- Deterministic integrations aren't affected. Existing integrations that aren't powered by an agent work as they did before. Their costs and behavior don't change.
- Personal agents use an allowance first. Actions that personal agents take draw down your edition's monthly included allowance, one unit each, whether they're Standard or Advanced. After the allowance runs out, each action is charged in Flex Credits at its Standard or Advanced rate. Enterprise agents don't use the allowance. They're charged from the first action.

## Agentforce and Data 360 Usage

When your org uses Agentforce or generative AI as part of an Agent Action, it consumes [Agentforce Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US) or [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&language=en_US&type=5). Active Einstein Requests consume credits first. If you run out of Einstein Requests or never had any, your org consumes Agentforce Flex Credits.

When an agent queries or processes data in Data 360, your org consumes credits from either the [Data Services consumption card](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US) or the [Flex Credits consumption card.](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US)

- **[Agent Action Metering Rules](https://help.salesforce.com/s/articleView?id=platform.aif_metering.htm&release=264.0.0&type=5)**  
    Agent Actions are calls made by a registered third-party agent to the Salesforce Platform, whether directly or over Model Context Protocol (MCP). Some agent actions are metered and other unmetered, meaning they won't use your allowance or Flex Credits.
- **[Agent Action Scenarios](https://help.salesforce.com/s/articleView?id=platform.aif_scenarios.htm&release=264.0.0&type=5)**  
    Review example scenarios that show how metering rules apply to everyday agent tasks. Predict whether a workflow is unmetered, counts as one or more Standard Agent Actions, or triggers an Advanced Agent Action.

#### See Also

- [_Salesforce Help_: How Third-Party Agents Are Metered](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_meter_third_party_agents.htm&language=en_US)
- [_Salesforce Help_: Understand Third-Party Agents](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_third_party_agents.htm&language=en_US)
- [_Salesforce Help_: Flex Credits Billable Usage Types for Agent Actions](https://help.salesforce.com/s/articleView?id=platform.aif_flex_credits.htm&release=264.0.0&type=5 "Agentic API usage, either direct invocation or through a Salesforce Model Context Protocol (MCP) can impact Flex Credit consumption when agents are registered. Every Agent Action is either standard or advanced. Salesforce meters the outcome of the operation, not the intermediate processing steps.")
- [_Salesforce Help_: About Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&language=en_US)
- [_Salesforce Help_: Flex Credits Billable Usage Types for Agentforce and Generative AI](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US)
- [_Salesforce Help_: Flex Credits Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&language=en_US)
- [_Salesforce Knowledge_: Understand Agent Actions in Headless Use Cases](https://help.salesforce.com/s/articleView?id=005360285&language=en_US)
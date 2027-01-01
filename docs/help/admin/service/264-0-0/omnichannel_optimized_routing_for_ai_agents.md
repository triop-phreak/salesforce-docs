---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c011ce9af64f3a3b26fd41fe5d250d4ff015946973b81181999e293fa909cba7
title: Optimized Routing for Agentforce Agents and Enhanced Bots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_optimized_routing_for_ai_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_optimized_routing_for_ai_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0009f86f91670c2b97283a0044ac787a0c5273bbc8fa2e0e56f18ce0d9b4ad8
description: Agentforce agents and enhanced bots use optimized routing to connect users to support faster.
products:
  - Service Cloud
release: "264"
---
# Optimized Routing for Agentforce Agents and Enhanced Bots

Agentforce agents and enhanced bots use optimized routing to connect users to support faster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Agentforce agents and enhanced bots use optimized routing to reduce the time between a user starting a conversation and receiving a first response. Omni-Channel connects users directly to the agent or bot as soon as the conversation starts, instead of waiting for multiple routing confirmation steps to complete. This approach removes background steps from the connection path, resulting in faster, more responsive interactions.

**How Routing Works**

Previously, routing a conversation to an agent or bot required a series of confirmation steps before the connection was established. Because Agentforce agents and enhanced bots are always available, the updated routing process skips those steps and connects the user immediately.

The updated routing behavior includes these steps:

- Omni-Channel skips creating a Pending Service Routing (PSR) record.
- Omni-Channel creates the AgentWork record in the Opened (Accepted) status.
- The agent or bot immediately joins the conversation.
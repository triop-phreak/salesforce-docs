---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9c752d25e92187a864864cbd9c856cce420904f7fa563948a8bea4ba0d0072a
title: Custom Components in Self-Service Agent Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/custom_components_in_self_service_agent_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.custom_components_in_self_service_agent_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 815987fb531b29bf9ea9a74c1157c504e4fe2f25ee45de628fc84e57fb93dc33
description: Your Self-Service agent can show interactive content directly inside the conversation by using the existing Custom Lightning Types and Lightning Web Components pattern. This capability isn't a new Agentforce Orchestrator feature, and it isn't configured in Experience Builder.
products:
  - Experiences
release: "264"
---
# Custom Components in Self-Service Agent Responses

Your Self-Service agent can show interactive content directly inside the conversation by using the existing Custom Lightning Types and Lightning Web Components pattern. This capability isn't a new Agentforce Orchestrator feature, and it isn't configured in Experience Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

## How Custom Components Appear in a Conversation

Salesforce ships one out-of-the-box component that you can add to an agent. To extend the response further, create a Custom Lightning Type paired with a Lightning Web Component, and add it to any agent action. When the agent takes that action during a conversation, the component renders directly inside the response.

Custom content from this pattern appears only in the agent's conversation. It isn't rendered on other Experience Cloud site pages.

## Build Your Own Custom Components

The Custom Lightning Type and Lightning Web Component pattern is already publicly documented. Follow the step-by-step guidance from the Salesforce Developer blog to design, package, and attach your component to an Agentforce agent action.

See [Enhance the Agent UI with Custom LWCs and Lightning Types](https://developer.salesforce.com/blogs/2025/07/enhance-the-agent-ui-with-custom-lwcs-and-lightning-types).
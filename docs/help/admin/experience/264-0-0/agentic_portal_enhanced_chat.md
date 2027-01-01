---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64ce213d924f6d9ccef26fd8160a4246d1ba45a8090c7ff6f1f6df66ae776551
title: How Enhanced Chat Auto-Provisions with Your Agentic Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_enhanced_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_enhanced_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 711802d72825128a47c4619c4ef878b5b7d59f0499569ae53333c728c4a7ef91
description: When you publish, the wizard creates the Enhanced Chat records the portal needs, so you don't configure them separately.
products:
  - Experiences
release: "264"
---
# How Enhanced Chat Auto-Provisions with Your Agentic Portal

When you publish, the wizard creates the Enhanced Chat records the portal needs, so you don't configure them separately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

A conversation in an Agentic Portal needs several records that work together: an Embedded Service Deployment that hosts the chat window, a messaging channel that carries messages, an orchestrator that routes conversations, and an Agentforce Service Agent that answers. The wizard creates these records when you click Publish. The one exception is the agent. If you choose to create a new agent in the wizard, it's created earlier.

For each of these records, you can select an existing one or create a new one. The choices connect like this:

- **Embedded Service Deployment.** The list shows only deployments that aren't in use. If you select an existing deployment, the wizard fills in its messaging channel, orchestrator, and agent. If you create a new deployment, you can still link it to an existing channel or create a new channel.
- **Orchestrator.** If you select an existing orchestrator, the wizard shows the agents attached to it. If you create a new one, you can select an existing agent or create one.
- **Agent.** You need an agent to publish. Guest and authenticated users can use different deployments.

After you click Publish, the wizard shows build progress while it creates the records. If your site already has some of these records, the wizard shows them, and it adds only what's missing.

## Records That the Wizard Creates for Enhanced Chat

 
| Record | Description |
| --- | --- |
| Embedded Service Deployment | Hosts the Enhanced Chat window on the portal. |
| Enhanced Chat | Carries customer messages to the Agentforce Service Agent. |
| Agentforce Orchestrator | Routes the conversation through the Agentforce Service Agent. |
| Agentforce Service Agent | Answers customer questions. |
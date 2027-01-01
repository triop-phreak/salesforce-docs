---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d80ab73c92e23823b913c1a02e08459db45255797adf1b537dec696e630967fc
title: Sales Agents Roles and Responsibilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_personas.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_personas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 878a1cf57136ae2e56013d6609fa7c05ce163d58cfca13def8c1aa5cb56e7eab
description: Learn about the business roles and responsibilities that enabe, manage, and use sales agents and which permissions are required for each role.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Sales Agents Roles and Responsibilities

Learn about the business roles and responsibilities that enabe, manage, and use sales agents and which permissions are required for each role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce Sales Coach add on.</td></tr></tbody></table>

## Sales Agents

This role is designated for the autonomous agents themselves: Agentforce Engagement and Agentforce Sales Coach. Each agent requires its own user record in Salesforce. Assign the correct permission set to each agent’s user record. Assign this permission set only to the user representing the autonomous agent. Assign only one of these permission sets per agent user record.

Agent responsibilities include generating AI outputs based on the subagents, actions, and prompt templates tied to each agent.

Assign these permissions to the agent user.

 
| Agent Type | Permission Set |
| --- | --- |
| Engagement Agent | Agentforce SDR Agent |
| Agentforce Sales Coach | Agentforce Sales Coach |

## Agent Managers

This role is responsible for managing and monitoring sales agents within your sales teams. Users with agent manager permissions have access to modify subagents and actions, and customize prompt template instructions.

Assign these permissions for a user to manage and configure your agent.

 
| Agent Type | Permission Set |
| --- | --- |
| Engagement Agent | Configure Agentforce SDR Agent |
| Agentforce Sales Coach | Manage Agentforce Sales Coach |

## Agent Users

This role represents the users leveraging a sales agent to support them in their role. For sales agents, these users are usually sales reps.

Assign these permissions to grant sales reps access to your agent.

 
| Agent Type | Permission Set |
| --- | --- |
| Engagement Agent | Use Agentforce SDR Agent |
| Agentforce Sales Coach | Use Agentforce Coach Agent |
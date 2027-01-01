---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b44763f568329f92b54d168046244cfb8663b1cb069bfcd00594b464aaff9e4
title: Engagement Agent Subagents, Actions, and Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_topics_actions_prompts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_topics_actions_prompts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c28edc7e0b043e6ab0a6440576f1e91a62265a9abf0cf8700dd02d8cee112cd
description: To generate appropriate, customized emails, the Agentforce Engagement agent template includes these subagents, actions, and prompt templates.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Engagement Agent Subagents, Actions, and Prompt Templates

To generate appropriate, customized emails, the Agentforce Engagement agent template includes these subagents, actions, and prompt templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and the Agentforce Engagement add-on.</td></tr></tbody></table>

  
| SUBAGENT | Agent Action | Prompt Template |
| --- | --- | --- |
| Follow-up Outreach | Get Record Details | None |
|   | Return Calendar Link | None |
| Generic Response | Get Record Details | None |
|   | Return Calendar Link | None |
| Initial Outreach | Get Record Details | None |
| Manage Opt-Out | Opt Out Target | None |
| Meeting Response | Get Record Details | None |
|   | Return Calendar Link | None |
| Product Q & A | Get Record Details | None |
|   | Answer Questions with Knowledge | Answer Question with Knowledge |
|   | Return Calendar Link |   |

## Legacy Subagents and Actions

Engagement agents created before October 7, 2025 used a different set of subagents and actions. When customizing an agent, don’t combine older subagents and actions with newer versions. Don’t use the older subagents or actions with a newer agent configuration.

If you do use the legacy subagent and action versions of with an agent created after October 7, 2025, be sure to remove the Schedule Email action from the agent’s list of subagents.

  
| subagent | Agent Action | Prompt Template |
| --- | --- | --- |
| Send Outreach | Sales SDR: Draft Initial Outreach Email | Draft Agentforce SDR Email |
|   | Sales SDR: Draft Nudge Email | Follow up Agentforce SDR Email |
|   | Schedule Email | None |
|   | Sales SDR: Draft Initial Outreach Email for Contact or Person Account | Draft Agentforce SDR Email For Contact |
|   | Sales SDR: Draft Nudge Email for Contact or Person Account | Follow up Agentforce SDR Email For Contact |
| Respond to Prospect | Sales SDR: Draft Meeting Request Email | Reply with Meeting Agentforce SDR Email |
|   | Sales SDR: Draft Meeting Request Email for Contact or Person Account | Reply with meeting Agentforce SDR Email For Contact |
|   | Sales SDR: Draft Generic Reply Email | Reply with fallback response Agentforce SDR Email |
|   | Sales SDR: Draft Generic Reply Email for Contact or Person Account | Reply with fallback response Agentforce SDR Email For Contact |
|   | Schedule Email | None |
|   | Sales SDR: Draft Email for Lead Question | Reply with Product QnA Agentforce SDR Email |
|   | Sales SDR: Draft Email for Contact or Person Account Question | Reply with Product QnA Agentforce SDR Email For Contact |
|   | Answer Questions with Knowledge | Answer Question with Knowledge |
| Manage Opt Out | Opt Out Target | None |
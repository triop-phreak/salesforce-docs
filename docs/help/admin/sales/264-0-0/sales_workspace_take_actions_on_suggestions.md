---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dbcaa68b0c26de9cea8c54ed6696d33837265110da4bd756dc0e2075498ea5b
title: Take Actions on Signals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_workspace_take_actions_on_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_workspace_take_actions_on_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3f190a28fb7c2d7f38f50232f537d189576516285cf1cfafab28bf294be88ae
description: Depending on the features turned on and the permissions you have, the suggested actions for a signal can differ. Click the suggested action to complete it, either manually or by routing the action to an agent.
products:
  - Sales Cloud
release: "264"
---
# Take Actions on Signals

Depending on the features turned on and the permissions you have, the suggested actions for a signal can differ. Click the suggested action to complete it, either manually or by routing the action to an agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

- Assign to Agent: Assign leads to the Lead Nurturing agent. This action is available if Agentforce Lead Nurturing is turned on and you have access to the agent.
- Send Email: Draft and send a list email to leads. This action is available if Agentforce Lead Nurturing is turned off or you don’t have access to the agent.
- Prepare: Summarize information about the meeting.
- Review: View and accept or decline opportunity field update signals. This action is available if Agentforce Pipeline Management is turned on and you have access to the agent.
- Draft Email: Get the Sales Management agent to draft a follow-up email or meeting request. This action is available if Agentforce Pipeline Management is turned on and you have access to the agent.

Hide a signal to remove it from the feed for 30 days. If the signal is still relevant after 30 days, it reappears.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Actions are unavailable if an agent lacks access to the necessary records or objects. For example, you can’t assign a lead to the Lead Nurturing agent if the lead is private or the agent doesn’t have permission to view it. Also, selecting an action results in an error if the lead’s email domain is blocked.
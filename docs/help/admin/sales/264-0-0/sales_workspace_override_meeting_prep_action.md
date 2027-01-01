---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aeaff088e11bea7692e32fb9caa583f8e00bf4d165aef4f46e6877d642c3c79a
title: Override Default Actions for Meeting Prep Signals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_workspace_override_meeting_prep_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_workspace_override_meeting_prep_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f0c81ad3a1e3c8ba8c0bc088cd8c7c809b4a751ba2fb24081374491a536c03c
description: Replace standard meeting prep actions on Sales Workspace with custom Agentforce side panel actions.
products:
  - Sales Cloud
release: "264"
---
# Override Default Actions for Meeting Prep Signals

Replace standard meeting prep actions on Sales Workspace with custom Agentforce side panel actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

To point the action at your own agent, first create an Agent Quick Action.

Customize your sales team’s workflow by modifying the standard meeting preparation actions on Sales Workspace. You can seamlessly deactivate actions, restore default behaviors, or replace them with custom Agent Quick platform actions to better fit your business needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note When you update these settings, your previous recommendations are not purged. However, if a user does not have access to a newly assigned Agent, their specific recommendations are purged from the feed.

1. From Setup, in the Quick Find box, enter Workspace Signals and select it.
2. For the Prepare for a Meeting signal, select **Edit** from the quick actions list.
3. Select an agent you want to assign to the signal.
4. Click **Done**.
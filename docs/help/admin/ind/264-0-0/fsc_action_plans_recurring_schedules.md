---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8608de59abebd2becd139427c9b3bb1c4743d988c32048a57989a19b9b20bf51
title: Schedule Recurring Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_recurring_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_recurring_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74de365759be60675dbdc346363d2cc99b392f85be18747d83646e1bd8a7618b
description: With a recurring schedule, you can create recurring action plans for repeatable business processes. Before creating a recurring schedule for action plans, identify the tasks that you must perform.
products:
  - Manufacturing
release: "264"
---
# Schedule Recurring Action Plans

With a recurring schedule, you can create recurring action plans for repeatable business processes. Before creating a recurring schedule for action plans, identify the tasks that you must perform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)

Note Orchestration Flow for Recurrence Scheduler and Recurrence Schedule Flow apply only to Action Plans customers.

Before you create a recurring schedule for action plans, ensure that your Salesforce admin clones and activates the orchestration flow. If you don’t want to use the recurring schedule later, you can deactivate it.

1. **[Activate the Recurrence Schedule Flow for Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_activate_recurring_schedule_flow.htm&release=264.0.0&type=5)**  
    Before you create a recurring schedule for an action plan, clone Orchestration flow for Recurrence Scheduler and then activate it.
2. **[Create or Edit Recurring Schedules for Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_create_edit_recurring_schedule.htm&release=264.0.0&type=5)**  
    Create a recurring schedule for an action plan if you want the action plan to repeat periodically. You can change a recurring schedule after you've created it.
3. **[Deactivate or Reactivate Recurring Schedules for Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_deactivate_recurring_schedule.htm&release=264.0.0&type=5)**  
    When you create a recurring schedule, it’s activated by default. If you don’t want to use a recurring schedule, you can deactivate it. Deactivating a recurring schedule stops it from running until you reactivate it.

#### See Also

- [Enable Additional Permissions for Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_object_permissions.htm&release=264.0.0&type=5 "Help users manage action plan details by giving them the appropriate level of permissions for the required objects.")
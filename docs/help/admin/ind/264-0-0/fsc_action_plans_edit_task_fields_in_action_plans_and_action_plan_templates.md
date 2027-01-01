---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca5bc24f9accc756fcf60675284f16934aa36d8b3d30095f053fddf9bc9acf75
title: Edit Task Fields in Action Plans and Action Plan Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_edit_task_fields_in_action_plans_and_action_plan_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_edit_task_fields_in_action_plans_and_action_plan_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba772a5e241cf8a8047769802b2214f3a2cada2543baf3f782518b560094807f
description: Edit multiple task field values at once from the action plan task list instead of editing each task individually in action plans and action plan templates.
products:
  - Manufacturing
release: "264"
---
# Edit Task Fields in Action Plans and Action Plan Templates

Edit multiple task field values at once from the action plan task list instead of editing each task individually in action plans and action plan templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1856e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1856e66 ">To configure
              action
              plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1856e66 ">
              <p>Action Plans
                permission
                set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)

Note Editing is available for default fields for action plan task (Subject, Priority, Status, and DueDate) and action plan template task (Subject, Priority, DaysToComplete, and Required). For custom fields, the datatypes supported are text, boolean, and picklist (single select)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)

Note You can add a maximum of 200 tasks to an action plan template.

1. Open the action plan or action plan template where you want to edit the task fields.
2. On the Action Plan Task List component, click **Edit Tasks**.
3. Click the pencil icon next to the task fields that you want to edit.
4. Save your changes.
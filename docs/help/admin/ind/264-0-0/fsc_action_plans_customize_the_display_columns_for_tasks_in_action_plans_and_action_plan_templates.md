---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88e11037a04f97b6d73e52eb0fb586ee497b2b3c7db665ca519741306808e418
title: Customize the Display Columns for Tasks in Action Plans and Action Plan Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_customize_the_display_columns_for_tasks_in_action_plans_and_action_plan_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_customize_the_display_columns_for_tasks_in_action_plans_and_action_plan_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 746f09c023ac8c6735ee3bf6cd46c872084d240134f51d50bb75c869d2f53d53
description: Add or remove columns from the Action Plan task list view in action plans and action plan templates.
products:
  - Manufacturing
release: "264"
---
# Customize the Display Columns for Tasks in Action Plans and Action Plan Templates

Add or remove columns from the Action Plan task list view in action plans and action plan templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5202e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5202e66 ">To configure
              action
              plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5202e66 ">
              <p>Action Plans
                permission
                set</p>
              <p>OR</p>
              <p>FSC Sales </p>
              <p>OR</p>
              <p>FSC Services </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)

Note For the additional task fields, the data types supported for column customization are text, boolean, and picklist (single select). All data types are supported for the default fields.

1. Open the action plan or action plan template that you want to customize the display of columns for.
2. From Setup, click **Edit Page**.
3. Select the tasks component.
4. In the Properties pane, under Tasks Fields Columns, click **Select**.
5. From the Available list, move the columns from the Available to the Selected list and sort their order as needed.
    
    ![Action Plans Customize columns, click select to add columns to the task list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/action_plans/images/action_plans_help_customize_columns.png)
    
    ![Action Plans Customize Columns, Move fields to selected list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/action_plans/images/action_plans_help_customize_columns_1.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)
    
    Note You can select both the default fields and the additional fields and You can select up to 8 fields to be shown on the tasks list view.
6. Click**OK**.
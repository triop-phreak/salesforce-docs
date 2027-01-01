---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ddfab2e495575b6955c00ae0de0120b03c34a1a43b6bf7bd752eb77d023af15
title: Include More Fields in Action Plan Template Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_include_more_fields_in_action_plan_template_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_include_more_fields_in_action_plan_template_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14f04f5f0f032bbd75365eea8bff8d8b5edb69b5c157e1180d4149e042fdc56c
description: When creating tasks for action plan templates, you can capture more data for the tasks by including up to eight additional standard and custom fields in addition to the default fields, such as subject, priority, days, and comments.
products:
  - Manufacturing
release: "264"
---
# Include More Fields in Action Plan Template Tasks

When creating tasks for action plan templates, you can capture more data for the tasks by including up to eight additional standard and custom fields in addition to the default fields, such as subject, priority, days, and comments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d3178e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3178e66 ">To configure Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3178e66 ">
              <p>Action Plans permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data </p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the action plan template record page, click the Setup icon, and select **Edit Page**.
2. Click the Task component to select it.
3. In the Properties pane, under Fields to Include, click **Select** and move the desired fields to the Selected list, then reorder them as needed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)
    
    Note Ensure that the data types of the new fields are picklist, checkbox, or text field. If ad hoc creation of tasks is enabled, create a task and then edit it again to view the new fields. You can add custom fields to templates, but dependent picklists aren't supported for action plan templates.
4. Click **OK** and save your changes.
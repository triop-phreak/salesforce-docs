---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 879fd5697f5e1c43965114002b05e3a26748cc2ccce1c440fdaccc80d87ea84c
title: Add Microsoft® Outlook® Tasks to Salesforce for Outlook (Retiring) Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_side_panel_add_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_side_panel_add_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60bd35a2f8f220f1900db52e40b1e5740e96f8378b983ea6aeaf0ac9663a5de5
description: You can add Outlook tasks to multiple Salesforce contacts and to one other record that accepts tasks, like an account, a lead, or an opportunity. The task is added to the Salesforce record as an activity, which you can see on the record’s Activity History or Open Activities related lists.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add Microsoft® Outlook® Tasks to Salesforce for Outlook (Retiring) Records

You can add Outlook tasks to multiple Salesforce contacts and to one other record that accepts tasks, like an account, a lead, or an opportunity. The task is added to the Salesforce record as an activity, which you can see on the record’s Activity History or Open Activities related lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126125e93">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126125e93 ">To display the Salesforce Side Panel in Outlook:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126125e93 ">Side Panel in your Outlook configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126125e93 ">To add Outlook emails (including attachments), events, and tasks to Salesforce
              records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126125e93 ">Add Email in your Outlook configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126125e93 ">To add emails (including attachments), events, and tasks to multiple
              contacts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126125e93 ">Allow Users to Relate Multiple Contacts to Tasks and Events in Activity
              Settings</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Add Outlook tasks to Salesforce records from Tasks in Microsoft Outlook.

1. Select the task that you want to add to a Salesforce record.
2. Click ![Side panel search icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_search_icon.png) in the side panel to display the Salesforce record to which you’d like to add the task.
3. Click ![Add task icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_task.png) next to the record in the search results.
    
    ![Salesforce side panel in Outlook tasks](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_task_panel.png)
    
    You’ll see ![Salesforce Side Panel Added Task Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_task_green.png) after you add the task.
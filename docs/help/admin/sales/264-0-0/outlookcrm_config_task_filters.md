---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6423763a548b1438dc714d4c165bbf147129a1dc90ae176053947a8104f9fe60
title: Create Task Filters for Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_config_task_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_task_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74045fc68a5e6894d1051c5238417c54645e5f4cdaef3617d438973d88e893ab
description: Specify which tasks sync between Microsoft® Outlook® and Salesforce for your sales teams.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create Task Filters for Salesforce for Outlook (Retiring)

Specify which tasks sync between Microsoft® Outlook® and Salesforce for your sales teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d104817e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104817e92 ">To view configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104817e92 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104817e92 ">To create, edit, or delete configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104817e92 ">Manage Email Client Configurations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104817e92 ">
              <span id="outlookcrm_config_task_filters__d1420e479"><a name="outlookcrm_config_task_filters__d1420e479"><!-- --></a>To create, edit, or delete datasets:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104817e92 ">
              <span id="outlookcrm_config_task_filters__d1420e485"><a name="outlookcrm_config_task_filters__d1420e485"><!-- --></a>Sync Direction can't be <kbd>Don't
                  sync</kbd></span>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Datasets consist of filters that limit what records sync. For example, most users sync past-due tasks, while other users sync only current and future tasks. Salesforce for Outlook syncs tasks based on their due dates rather than their start dates. For example, if you're syncing current and future tasks only, a task that started yesterday still syncs.

The Data Sets section of the Outlook Configuration detail page shows a summary of the configuration's current task filters.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Salesforce for Outlook doesn't sync every kind of task. These kinds of tasks never sync:

- Recurring Outlook tasks to Salesforce
- Completed tasks, if marked as completed before Salesforce for Outlook syncs
- Emails or contacts added to your to-do list when you flag items for follow-up (because Outlook doesn't consider these items to be tasks)

1. [Define a data set](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_def_data_sets.htm&release=264.0.0&type=5 "Datasets consist of filters that limit what records sync. Each configuration must have a dataset in order for users to sync with Outlook.") for a configuration.
2. Under Tasks, enter one of these filters in the Greater or equal to field.
    
    - TODAY—Syncs tasks that are due on or after today. The start time is 12:00 a.m.
    - LAST MONTH—Syncs tasks that were due on or after the first day of last month.
    - LAST N DAYS—Syncs tasks that were due on or after a specified number of days ago, such as LAST 30 DAYS.
3. Choose whether recurring Salesforce tasks sync to Outlook.
    
    ![Set Recurring Salesforce Tasks to Sync to Microsoft Outlook](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_recurring_task_config.png)
4. You can use the **Get Record Count** button to check how many records sync for a sample Salesforce for Outlook user based on the configuration's filters.
5. Save the dataset.

#### See Also

- [Salesforce for Outlook (Retiring) Configurations and Email Application Publisher Layouts](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_about.htm&release=264.0.0&type=5 "To set up your Salesforce for Outlook users with the settings they need, create Outlook configurations and email application publisher layouts.")
- [How Tasks Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_tasks.htm&release=264.0.0&type=5 "Keep Microsoft® Outlook® and Salesforce tasks in sync.")
- [Sample Lightning Sync and Salesforce for Outlook (Retiring) Datasets](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sample_data_sets.htm&release=264.0.0&type=5 "Because users with the same role usually have similar data sync requirements, many administrators create sync configurations based on the positions in their organization. The following sample datasets are for common Salesforce groups. Your Salesforce for Outlook and Lightning Sync users have unique needs, but you can use these examples as a reference to help you get started creating Outlook configurations (for Salesforce for Outlook users) and Lightning Sync configurations (for Lightning Sync users).")
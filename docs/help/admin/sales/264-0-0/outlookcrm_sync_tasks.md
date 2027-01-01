---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdceb39b38f351236c33fd5914c916d897c070fa021453e6bcc9a6914536bc7f
title: How Tasks Sync with Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sync_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48cc695e224acd94c237c6d177c3cc441c6d0621e75e2f6c4b6f8ae58da0b6dd
description: Keep Microsoft® Outlook® and Salesforce tasks in sync.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Tasks Sync with Salesforce for Outlook (Retiring)

Keep Microsoft® Outlook® and Salesforce tasks in sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172698e91">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172698e91 ">To sync tasks from Outlook to Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172698e91 ">Read and Edit on tasks, and task sync direction set to <kbd>Outlook to
              Salesforce</kbd></td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172698e91 ">To sync tasks from Salesforce to Outlook:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172698e91 ">Read and Edit on tasks, and task sync direction set to <kbd>Salesforce to
              Outlook</kbd></td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172698e91 ">To sync tasks both ways:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172698e91 ">Read and Edit on tasks, and task sync direction set to <kbd>Sync both
              ways</kbd></td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

After a task is in Salesforce, you can assign it to related records, like contacts, accounts, and opportunities.

## Which Tasks Sync

Your Outlook configuration defines which items are set to sync, which direction the data flows between Outlook and Salesforce, and what happens when data conflicts. The task filters in your configuration determine which tasks sync. The possible filters are:

- TODAY—Syncs tasks that are due on or after today. The start time is 12:00 a.m.
- LAST MONTH—Syncs tasks that were due on or after the first day of last month.
- LAST N DAYS—Syncs tasks that were due on or after a specified number of days ago, such as LAST 30 DAYS.

Salesforce for Outlook doesn't sync every kind of task. These kinds of tasks sync until they fall outside of the date range set in your task filter:

- Recurring Salesforce tasks to Outlook
- Completed tasks, if marked as completed after Salesforce for Outlook syncs
- Deferred tasks
- In progress tasks
- Not started tasks
- Repeating tasks, which you create in Salesforce
- Tasks flagged for follow-up
- Waiting on someone else tasks

## Which Tasks Don't Sync

- Recurring Outlook tasks to Salesforce
- Completed tasks, if marked as completed before Salesforce for Outlook syncs
- Emails or contacts added to your to-do list when you flag items for follow-up (because Outlook doesn't consider these items to be tasks)

## How We Match Tasks

When tasks first sync, we link them with existing tasks that have the same subject and due date. If you don’t assign due dates to tasks, we link them using the same subject only.

## How You Assign Tasks to Salesforce Records

After a task is added to Salesforce, you can assign it to other records using the My Unresolved Items page or the Related To and Name fields on the task record. The task is added to the associated record's Activity History or Open Activities related list. You can't save changes if your tasks have a required custom field or an activity custom field becomes required after items are added to your unresolved tasks list.

## Excluding Certain Records from Syncing

If you chose the Sync All Outlook Items option for your sync method during setup, you can exclude certain items from syncing in these ways.

- You can choose to sync items you mark as Private in Microsoft® Outlook®. If you don’t want to sync private items, open Salesforce for Outlook Settings, and deselect the types of private items you don’t want to sync.
    
    If you have synced items in Outlook that you later mark as Private, those items remain in Salesforce. The corresponding Salesforce items, however, no longer receive updates if you modify the ones in Outlook.
- If you don’t want certain Outlook items to sync, regardless of whether they’re marked as Private, assign them to the category _Don’t Sync with Salesforce_ in Outlook. For details on using categories in Outlook, refer to your Outlook documentation.

#### See Also

- [Syncing Between Salesforce for Outlook (Retiring) and Microsoft® Outlook®](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync.htm&release=264.0.0&type=5 "Stop duplicating your contacts, events, and tasks in Outlook and Salesforce and start syncing between the two systems with Salesforce for Outlook.")
- [Resolve Your Synced Outlook Tasks](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_unresolved_tasks.htm&release=264.0.0&type=5 "When tasks sync from Outlook with Salesforce for Outlook, they appear on the My Unresolved Items page. Use this page to either assign tasks to related Salesforce records or confirm that you want to leave them unassigned.")